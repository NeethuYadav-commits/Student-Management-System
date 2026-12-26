# Student Management System

## Project Overview

The **Student Management System** is an Angular-based web application designed to manage student records easily. It provides a simple and user-friendly interface to add, view, search, update, and delete student information.

## Technologies Used

- Angular 22
- TypeScript
- HTML5
- CSS3
- JavaScript
- Angular Reactive Forms

## Features

- **Dashboard:** Displays the total number of students and available courses.
- **Add Student:** Register new students with their details.
- **View Students:** Display all registered students in a table.
- **Search Students:** Search students by name, email, or course.
- **Edit Student:** Update existing student information.
- **Delete Student:** Remove student records with confirmation.
- **Form Validation:** Validates student name, email, course, and age.
- **Responsive Design:** Supports desktop and mobile screens.
- **Empty State:** Displays a message when no matching students are found.

## Student Information

The application manages the following details:

| Field | Description |
|---|---|
| ID | Unique student ID |
| Full Name | Student's full name |
| Email | Student's email address |
| Course | Enrolled course |
| Age | Student's age |

## Available Courses

- Java
- Angular
- Python

## Project Structure

```text
Student-Management-System/
│
├── public/
├── src/
│   └── app/
│       ├── components/
│       │   ├── dashboard/
│       │   ├── student-form/
│       │   └── student-list/
│       ├── models/
│       │   └── student.ts
│       ├── services/
│       │   └── student.service.ts
│       ├── app-module.ts
│       ├── app.ts
│       ├── app.html
│       └── app.css
│
├── angular.json
├── package.json
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/NeethuYadav-commits/Student-Management-System.git
```

### 2. Open the Project Folder

```bash
cd Student-Management-System
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
ng serve
```

Open your browser and visit:

```text
http://localhost:4200/
```

## Build the Project

To create a production build, run:

```bash
ng build
```

## Data Storage

This project currently uses an in-memory data service to manage student records. Sample student records are loaded when the application starts. Changes are maintained while the application is running, but they reset when the browser page is refreshed.

## Future Enhancements

- Backend integration using Spring Boot.
- Database connectivity using MySQL or PostgreSQL.
- Student login and authentication.
- Permanent data storage.

## Author

**Neethu Yadav**

GitHub: [NeethuYadav-commits](https://github.com/NeethuYadav-commits)

---

*This project was developed as part of an Angular Student Management System practical assignment.*
