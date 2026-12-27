# Student Management System

## Project Overview

The **Student Management System** is a full-stack web application developed to manage student records efficiently. It allows users to add, view, search, update, and delete student information through a simple and user-friendly interface.

The application uses Angular for the frontend, Spring Boot for the backend REST API, and PostgreSQL for database management.

## Technologies Used

### Frontend
- Angular 22
- TypeScript
- HTML5
- CSS3
- JavaScript
- Angular Reactive Forms

### Backend
- Java
- Spring Boot
- Spring Data JPA
- Maven
- REST API

### Database
- PostgreSQL

### Development Tools
- Visual Studio Code
- Git and GitHub
- Postman

## Features

- **Dashboard:** Displays total students and available courses.
- **Add Student:** Register new students with their details.
- **View Students:** Display all registered student records.
- **Search Students:** Search students by name, email, or course.
- **Edit Student:** Update existing student information.
- **Delete Student:** Remove student records.
- **Form Validation:** Validates student name, email, course, and age.
- **Duplicate Email Validation:** Prevents duplicate email addresses.
- **Database Integration:** Stores student records in PostgreSQL.
- **REST API Integration:** Connects Angular frontend with Spring Boot backend.
- **Responsive Design:** Supports desktop and mobile screens.

## Student Information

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
├── backend/
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       └── resources/
│   ├── .mvn/
│   ├── pom.xml
│   ├── mvnw
│   └── mvnw.cmd
│
├── public/
├── src/
│   └── app/
│       ├── components/
│       │   ├── dashboard/
│       │   ├── student-form/
│       │   └── student-list/
│       ├── models/
│       ├── services/
│       └── app-module.ts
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

### 3. Backend Setup

Navigate to the backend folder:

```bash
cd backend
```

Configure your PostgreSQL database credentials in the Spring Boot `application.properties` file.

Start the Spring Boot application:

```bash
mvnw.cmd spring-boot:run
```

The backend API runs at:

```text
http://localhost:8080/
```

### 4. Frontend Setup

Open another terminal and navigate to the frontend project folder:

```bash
cd Student-Management-System
```

Install dependencies:

```bash
npm install
```

Start the Angular application:

```bash
npm start
```

Open your browser and visit:

```text
http://localhost:4200/
```

## REST API Endpoints

Base URL:

```text
http://localhost:8080/api/students
```

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/students | Retrieve all students |
| POST | /api/students | Add a new student |
| PUT | /api/students/{id} | Update student details |
| DELETE | /api/students/{id} | Delete a student |

## Database

The application uses PostgreSQL to store student records permanently.

Spring Boot communicates with PostgreSQL through Spring Data JPA and provides REST APIs to the Angular frontend.

## Future Enhancements

- Student login and authentication.
- Role-based access control.
- Student attendance management.
- Advanced reporting and analytics.

## Author

**Neethu Yadav**

GitHub: [NeethuYadav-commits](https://github.com/NeethuYadav-commits)

---

*This project was developed as part of a Student Management System practical assignment.*
