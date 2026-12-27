import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Student } from '../../models/student';
import { StudentService } from '../../services/student.service';

@Component({
  selector: 'app-dashboard',
  standalone: false,
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {

  totalStudents = 0;
  availableCourses = 0;
  courses: string[] = [];

  constructor(
    private studentService: StudentService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadDashboardSummary();
  }

  loadDashboardSummary(): void {
    this.studentService.getStudents().subscribe({
      next: (students: Student[]) => {

        this.totalStudents = students.length;

        const uniqueCourses = new Map<string, string>();

        for (const student of students) {
          const courseName = student.course.trim();
          const key = courseName.toLowerCase();

          if (courseName && !uniqueCourses.has(key)) {
            uniqueCourses.set(key, courseName);
          }
        }

        this.courses = Array.from(uniqueCourses.values());
        this.availableCourses = this.courses.length;

        this.cdr.markForCheck();
      },

      error: (error) => {
        console.error('Failed to load dashboard data:', error);

        this.totalStudents = 0;
        this.availableCourses = 0;
        this.courses = [];

        this.cdr.markForCheck();
      },
    });
  }
}