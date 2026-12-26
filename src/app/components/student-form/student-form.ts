import { ChangeDetectorRef, Component, EventEmitter, Output } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  ValidationErrors,
  ValidatorFn,
} from '@angular/forms';
import { Student } from '../../models/student';
import { ServiceResult, StudentService } from '../../services/student.service';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function trimmedRequiredValidator(minLength = 1): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = String(control.value ?? '').trim();
    if (!value) {
      return { required: true };
    }
    if (value.length < minLength) {
      return {
        minlength: { requiredLength: minLength, actualLength: value.length },
      };
    }
    return null;
  };
}

function emailFormatValidator(control: AbstractControl): ValidationErrors | null {
  const value = String(control.value ?? '').trim();
  if (!value) {
    return { required: true };
  }
  return EMAIL_PATTERN.test(value) ? null : { emailFormat: true };
}

function ageValidator(control: AbstractControl): ValidationErrors | null {
  const rawValue = control.value;
  if (rawValue === null || rawValue === undefined || String(rawValue).trim() === '') {
    return { required: true };
  }

  const ageNumber = Number(rawValue);
  if (Number.isNaN(ageNumber) || !Number.isFinite(ageNumber) || ageNumber <= 0) {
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

  // Helper to decide when to show validation error text for a field
  shouldShowError(control: AbstractControl | null): boolean {
    return Boolean(control && control.invalid && (control.touched || this.submitted));
  }

  // Load an existing student's values into the form and switch to Edit Mode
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

  // Cancel Edit Mode and return cleanly to Add New Student Mode
  cancelEdit(): void {
    this.editingStudentId = null;
    this.resetForm();
    this.clearFeedback();
    this.cdr.markForCheck();
  }

  // Exit Edit Mode if the student currently being edited was deleted from the list
  clearEditIfDeleted(): void {
    if (this.editingStudentId === null) {
      return;
    }

    const stillExists = this.studentService
      .getStudents()
      .some((student) => student.id === this.editingStudentId);

    if (!stillExists) {
      this.cancelEdit();
    }
  }

  onSubmit(): void {
    this.submitted = true;
    this.clearFeedback();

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

    if (this.editingStudentId !== null) {
      const result: ServiceResult = this.studentService.updateStudent({
        id: this.editingStudentId,
        ...studentData,
      });

      this.feedbackMessage = result.message;
      this.feedbackType = result.success ? 'success' : 'error';

      if (result.success) {
        this.editingStudentId = null;
        this.resetForm();
        this.studentUpdated.emit();
      }
    } else {
      const result: ServiceResult = this.studentService.addStudent(studentData);

      this.feedbackMessage = result.message;
      this.feedbackType = result.success ? 'success' : 'error';

      if (result.success) {
        this.resetForm();
        this.studentAdded.emit();
      }
    }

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
