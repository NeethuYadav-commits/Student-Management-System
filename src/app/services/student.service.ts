import { Injectable } from '@angular/core';
import { Student } from '../models/student';

export interface ServiceResult {
  success: boolean;
  message: string;
}

@Injectable({
  providedIn: 'root',
})
export class StudentService {
  // In-memory array holding student records (resets on full browser refresh)
  private students: Student[] = [
    {
      id: 1,
      fullName: 'Rahul Sharma',
      email: 'rahul@example.com',
      course: 'Java',
      age: 22,
    },
    {
      id: 2,
      fullName: 'Ananya Verma',
      email: 'ananya@example.com',
      course: 'Angular',
      age: 21,
    },
    {
      id: 3,
      fullName: 'Kiran Patel',
      email: 'kiran@example.com',
      course: 'Python',
      age: 24,
    },
  ];

  // Counter used to generate unique IDs automatically
  private nextId = 4;

  // Return a copy of all students so components cannot accidentally modify the original array
  getStudents(): Student[] {
    return this.students.map((student) => ({ ...student }));
  }

  // Add a new student with an auto-generated unique ID and duplicate-email check
  addStudent(studentData: Omit<Student, 'id'>): ServiceResult {
    const cleanEmail = studentData.email.trim().toLowerCase();

    if (this.isDuplicateEmail(cleanEmail)) {
      return {
        success: false,
        message: 'A student with this email address already exists.',
      };
    }

    const newStudent: Student = {
      id: this.nextId++,
      fullName: studentData.fullName.trim(),
      email: studentData.email.trim(),
      course: studentData.course.trim(),
      age: Number(studentData.age),
    };

    this.students.push(newStudent);

    return {
      success: true,
      message: `Student "${newStudent.fullName}" added successfully.`,
    };
  }

  // Update only the matching student while preventing duplicate emails
  updateStudent(updatedStudent: Student): ServiceResult {
    const index = this.students.findIndex(
      (student) => student.id === updatedStudent.id
    );

    if (index === -1) {
      return {
        success: false,
        message: 'Student record not found.',
      };
    }

    const cleanEmail = updatedStudent.email.trim().toLowerCase();

    if (this.isDuplicateEmail(cleanEmail, updatedStudent.id)) {
      return {
        success: false,
        message: 'Another student is already using this email address.',
      };
    }

    this.students[index] = {
      id: updatedStudent.id,
      fullName: updatedStudent.fullName.trim(),
      email: updatedStudent.email.trim(),
      course: updatedStudent.course.trim(),
      age: Number(updatedStudent.age),
    };

    return {
      success: true,
      message: `Student "${this.students[index].fullName}" updated successfully.`,
    };
  }

  // Remove the matching student by ID
  deleteStudent(id: number): ServiceResult {
    const index = this.students.findIndex((student) => student.id === id);

    if (index === -1) {
      return {
        success: false,
        message: 'Student record not found.',
      };
    }

    const [removedStudent] = this.students.splice(index, 1);

    return {
      success: true,
      message: `Student "${removedStudent.fullName}" deleted successfully.`,
    };
  }

  // Filter students by fullName, email, or course without changing the original array
  searchStudents(searchTerm: string): Student[] {
    const query = searchTerm.trim().toLowerCase();

    if (!query) {
      return this.getStudents();
    }

    return this.students
      .filter(
        (student) =>
          student.fullName.toLowerCase().includes(query) ||
          student.email.toLowerCase().includes(query) ||
          student.course.toLowerCase().includes(query)
      )
      .map((student) => ({ ...student }));
  }

  // Helper method to check if an email is already used by another student
  private isDuplicateEmail(email: string, excludeId?: number): boolean {
    return this.students.some(
      (student) =>
        student.email.toLowerCase() === email && student.id !== excludeId
    );
  }
}
