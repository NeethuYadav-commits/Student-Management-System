import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Student } from '../models/student';

@Injectable({
  providedIn: 'root',
})
export class StudentService {

  private readonly apiUrl = 'http://localhost:8080/api/students';

  constructor(private http: HttpClient) {}

  // Get all students from PostgreSQL
  getStudents(): Observable<Student[]> {
    return this.http.get<Student[]>(this.apiUrl);
  }

  // Add a new student
  addStudent(studentData: Omit<Student, 'id'>): Observable<Student> {
    const student = {
      fullName: studentData.fullName.trim(),
      email: studentData.email.trim(),
      course: studentData.course.trim(),
      age: Number(studentData.age),
    };

    return this.http.post<Student>(this.apiUrl, student);
  }

  // Update an existing student
  updateStudent(updatedStudent: Student): Observable<Student> {
    const { id, ...studentData } = updatedStudent;

    return this.http.put<Student>(
      `${this.apiUrl}/${id}`,
      {
        ...studentData,
        fullName: studentData.fullName.trim(),
        email: studentData.email.trim(),
        course: studentData.course.trim(),
        age: Number(studentData.age),
      }
    );
  }

  // Delete a student
  deleteStudent(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}