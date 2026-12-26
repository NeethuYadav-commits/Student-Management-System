import { Component, signal, ViewChild } from '@angular/core';
import { Dashboard } from './components/dashboard/dashboard';
import { StudentForm } from './components/student-form/student-form';
import { StudentList } from './components/student-list/student-list';
import { Student } from './models/student';

@Component({
  selector: 'app-root',
  standalone: false,
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('student-management-app');

  @ViewChild(Dashboard) dashboard?: Dashboard;
  @ViewChild(StudentForm) studentForm?: StudentForm;
  @ViewChild(StudentList) studentList?: StudentList;

  onStudentAdded(): void {
    this.dashboard?.loadDashboardSummary();
    this.studentList?.loadStudents();
  }

  onStudentUpdated(): void {
    this.dashboard?.loadDashboardSummary();
    this.studentList?.loadStudents();
  }

  onEditStudent(student: Student): void {
    this.studentForm?.startEdit(student);
    const formElement = document.querySelector('app-student-form');
    if (formElement && typeof formElement.scrollIntoView === 'function') {
      formElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  onStudentsChanged(): void {
    this.dashboard?.loadDashboardSummary();
    this.studentForm?.clearEditIfDeleted();
  }
}
