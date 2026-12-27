import {
  ChangeDetectorRef,
  Component,
  EventEmitter,
  OnInit,
  Output,
} from '@angular/core';

import { HttpErrorResponse } from '@angular/common/http';
import { Student } from '../../models/student';
import { StudentService } from '../../services/student.service';

@Component({
  selector: 'app-student-list',
  standalone: false,
  templateUrl: './student-list.html',
  styleUrl: './student-list.css',
})
export class StudentList implements OnInit {

  @Output() editStudent = new EventEmitter<Student>();
  @Output() studentsChanged = new EventEmitter<void>();

  students: Student[] = [];
  private allStudents: Student[] = [];

  totalStudentCount = 0;
  searchTerm = '';
  feedbackMessage = '';
  feedbackType: 'success' | 'error' | '' = '';
  isLoading = false;

  constructor(
    private studentService: StudentService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadStudents();
  }

  // Load students from PostgreSQL through Spring Boot
  loadStudents(): void {
    this.isLoading = true;

    this.studentService.getStudents().subscribe({
      next: (students: Student[]) => {
        this.allStudents = students;
        this.totalStudentCount = students.length;
        this.applySearch();
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: (error: HttpErrorResponse) => {
        console.error('Failed to load students:', error);

        this.feedbackMessage = 'Unable to load students. Please check the backend connection.';
        this.feedbackType = 'error';
        this.isLoading = false;
        this.cdr.markForCheck();
      },
    });
  }

  // Search by name, email or course
  onSearchChange(): void {
    this.applySearch();
  }

  private applySearch(): void {
    const query = this.searchTerm.trim().toLowerCase();

    if (!query) {
      this.students = [...this.allStudents];
    } else {
      this.students = this.allStudents.filter(
        (student) =>
          student.fullName.toLowerCase().includes(query) ||
          student.email.toLowerCase().includes(query) ||
          student.course.toLowerCase().includes(query)
      );
    }

    this.cdr.markForCheck();
  }

  // Clear search
  clearSearch(): void {
    this.searchTerm = '';
    this.applySearch();
  }

  // Send the selected student to the form
  onEdit(student: Student): void {
    this.clearFeedback();
    this.editStudent.emit({ ...student });
  }

  // Delete student from PostgreSQL
  onDelete(student: Student): void {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${student.fullName}"?`
    );

    if (!confirmed) {
      return;
    }

    this.studentService.deleteStudent(student.id).subscribe({
      next: () => {
        this.feedbackMessage =
          `Student "${student.fullName}" deleted successfully.`;

        this.feedbackType = 'success';

        this.loadStudents();
        this.studentsChanged.emit();

        this.cdr.markForCheck();
      },

      error: (error: HttpErrorResponse) => {
        console.error('Failed to delete student:', error);

        this.feedbackMessage =
          error.error?.message || 'Failed to delete student. Please try again.';

        this.feedbackType = 'error';
        this.cdr.markForCheck();
      },
    });
  }

  // Clear feedback messages
  clearFeedback(): void {
    this.feedbackMessage = '';
    this.feedbackType = '';
  }
}