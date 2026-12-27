
import { HttpErrorResponse } from '@angular/common/http';
import { ChangeDetectorRef, Component, EventEmitter, Output } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  ValidationErrors,
  ValidatorFn,
} from '@angular/forms';

import { Student } from '../../models/student';
import { StudentService } from '../../services/student.service';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function trimmedRequiredValidator(minLength = 1): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = String(control.value ?? '').trim();

    if (!value) {
      return { required: true };
    }

    if (value.length < minLength) {
      return {
        minlength: {
          requiredLength: minLength,
          actualLength: value.length,
        },
      };
    }

    return null;
  };
}

function emailFormatValidator(
  control: AbstractControl
): ValidationErrors | null {
  const value = String(control.value ?? '').trim();

  if (!value) {
    return { required: true };
  }

  return EMAIL_PATTERN.test(value) ? null : { emailFormat: true };
}

function ageValidator(control: AbstractControl): ValidationErrors | null {
  const rawValue = control.value;

  if (
    rawValue === null ||
    rawValue === undefined ||
    String(rawValue).trim() === ''
  ) {
    return { required: true };
  }

  const ageNumber = Number(rawValue);

  if (
    Number.isNaN(ageNumber) ||
    !Number.isFinite(ageNumber) ||
    ageNumber <= 0
  ) {
    return { positiveNumber: true };
  }

  if (!Number.isInteger(ageNumber)) {
    return { wholeNumber: true };
  }

  if (ageNumber < 16 || ageNumber > 100) {
    return { range: { min: 16, max: 100 } };
  }

  return null;
}

@Component({
  selector: 'app-student-form',
  standalone: false,
  templateUrl: './student-form.html',
  styleUrl: './student-form.css',
})
export class StudentForm {
  @Output() studentAdded = new EventEmitter<void>();
  @Output() studentUpdated = new EventEmitter<void>();

  studentForm: FormGroup;
  editingStudentId: number | null = null;
  submitted = false;

  feedbackMessage = '';
  feedbackType: 'success' | 'error' | '' = '';
  isSaving = false;

  suggestedCourses: string[] = [
    'Java',
    'Python',
    'Angular',
    'Data Engineering',
  ];

  constructor(
    private fb: FormBuilder,
    private studentService: StudentService,
    private cdr: ChangeDetectorRef
  ) {
    this.studentForm = this.fb.group({
      fullName: ['', [trimmedRequiredValidator(2)]],
      email: ['', [emailFormatValidator]],
      course: ['', [trimmedRequiredValidator(1)]],
      age: ['', [ageValidator]],
    });
  }

  get isEditMode(): boolean {
    return this.editingStudentId !== null;
  }

  get fullName(): AbstractControl | null {
    return this.studentForm.get('fullName');
  }

  get email(): AbstractControl | null {
    return this.studentForm.get('email');
  }

  get course(): AbstractControl | null {
    return this.studentForm.get('course');
  }

  get age(): AbstractControl | null {
    return this.studentForm.get('age');
  }

  shouldShowError(control: AbstractControl | null): boolean {
    return Boolean(
      control && control.invalid && (control.touched || this.submitted)
    );
  }

  startEdit(student: Student): void {
    this.editingStudentId = student.id;

    this.studentForm.setValue({
      fullName: student.fullName,
      email: student.email,
      course: student.course,
      age: student.age,
    });

    this.studentForm.markAsPristine();
    this.studentForm.markAsUntouched();
    this.submitted = false;
    this.clearFeedback();

    this.cdr.markForCheck();
  }

  cancelEdit(): void {
    this.editingStudentId = null;
    this.resetForm();
    this.clearFeedback();
    this.cdr.markForCheck();
  }

  // Check whether the student being edited still exists in PostgreSQL.
  clearEditIfDeleted(): void {
    if (this.editingStudentId === null) {
      return;
    }

    this.studentService.getStudents().subscribe({
      next: (students) => {
        const stillExists = students.some(
          (student) => student.id === this.editingStudentId
        );

        if (!stillExists) {
          this.cancelEdit();
        }
      },
      error: (error: HttpErrorResponse) => {
        console.error('Unable to verify student record:', error);
      },
    });
  }

  // Add or update a student through the Spring Boot REST API.
  onSubmit(): void {
    this.submitted = true;
    this.clearFeedback();

    if (this.isSaving) {
      return;
    }

    if (this.studentForm.invalid) {
      this.studentForm.markAllAsTouched();

      this.feedbackMessage = this.isEditMode
        ? 'Please fix the highlighted errors before updating.'
        : 'Please fix the highlighted errors before registering.';

      this.feedbackType = 'error';
      this.cdr.markForCheck();
      return;
    }

    const studentData = {
      fullName: String(this.fullName?.value ?? '').trim(),
      email: String(this.email?.value ?? '').trim(),
      course: String(this.course?.value ?? '').trim(),
      age: Number(this.age?.value),
    };

    this.isSaving = true;

    if (this.editingStudentId !== null) {
      const updatedStudent: Student = {
        id: this.editingStudentId,
        ...studentData,
      };

      this.studentService.updateStudent(updatedStudent).subscribe({
        next: (savedStudent) => {
          this.feedbackMessage =
            `Student "${savedStudent.fullName}" updated successfully.`;

          this.feedbackType = 'success';
          this.editingStudentId = null;
          this.resetForm();
          this.studentUpdated.emit();

          this.isSaving = false;
          this.cdr.markForCheck();
        },

        error: (error: HttpErrorResponse) => {
          this.handleApiError(
            error,
            'Failed to update student. Please try again.'
          );
        },
      });
    } else {
      this.studentService.addStudent(studentData).subscribe({
        next: (savedStudent) => {
          this.feedbackMessage =
            `Student "${savedStudent.fullName}" added successfully.`;

          this.feedbackType = 'success';
          this.resetForm();
          this.studentAdded.emit();

          this.isSaving = false;
          this.cdr.markForCheck();
        },

        error: (error: HttpErrorResponse) => {
          this.handleApiError(
            error,
            'Failed to register student. Please try again.'
          );
        },
      });
    }
  }

  private handleApiError(
    error: HttpErrorResponse,
    fallbackMessage: string
  ): void {
    console.error('Student API error:', error);

    this.feedbackMessage =
      error.error?.message ||
      (error.status === 0
        ? 'Cannot connect to the server. Check whether Spring Boot is running.'
        : fallbackMessage);

    this.feedbackType = 'error';
    this.isSaving = false;
    this.cdr.markForCheck();
  }

  resetForm(): void {
    this.studentForm.reset({
      fullName: '',
      email: '',
      course: '',
      age: '',
    });

    this.studentForm.markAsPristine();
    this.studentForm.markAsUntouched();
    this.submitted = false;
  }

  clearFeedback(): void {
    this.feedbackMessage = '';
    this.feedbackType = '';
  }
}
