import { ChangeDetectorRef, Component, EventEmitter, OnInit, Output } from '@angular/core';
import { Student } from '../../models/student';
import { ServiceResult, StudentService } from '../../services/student.service';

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
  totalStudentCount = 0;
  searchTerm = '';
  feedbackMessage = '';
  feedbackType: 'success' | 'error' | '' = '';

  constructor(
    private studentService: StudentService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadStudents();
  }

  // Load all students or apply the current search query
  loadStudents(): void {
    this.totalStudentCount = this.studentService.getStudents().length;

    if (this.searchTerm.trim()) {
      this.students = this.studentService.searchStudents(this.searchTerm);
    } else {
      this.students = this.studentService.getStudents();
    }

    this.cdr.markForCheck();
  }

  // Called whenever the user types in the search box
  onSearchChange(): void {
    this.students = this.studentService.searchStudents(this.searchTerm);
  }

  // Clear the search input and show all students again
  clearSearch(): void {
    this.searchTerm = '';
    this.loadStudents();
  }

  // Send the selected student to the parent/form component for editing
  onEdit(student: Student): void {
    this.clearFeedback();
    this.editStudent.emit({ ...student });
  }

  // Ask for confirmation before deleting the selected student
  onDelete(student: Student): void {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${student.fullName}"?`
    );

    if (!confirmed) {
      return;
    }

    const result: ServiceResult = this.studentService.deleteStudent(student.id);
    this.feedbackMessage = result.message;
    this.feedbackType = result.success ? 'success' : 'error';

    if (result.success) {
      this.loadStudents();
      this.studentsChanged.emit();
    }
  }

  // Clear the status banner message
  clearFeedback(): void {
    this.feedbackMessage = '';
    this.feedbackType = '';
  }
}
