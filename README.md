#Employee & Project Management System
A full-stack web application designed to manage employees, projects, tasks, and employee-project assignments from a centralized dashboard.

The application provides a simple interface for managing organizational resources and demonstrates the integration of a React frontend with a Spring Boot REST API and MySQL database.

--------

#Features
- Employee Management
  - Add employees
  - View employees
  - Search employees
  - Update employee information
  - Delete employees
  - 
- Project Management
  - Create projects
  - View projects
  - Search projects
  - Update projects
  - Delete projects

- Task Management
  - Create and manage tasks
  - Track task information
  - Update task status

- Employee-Project Assignment
  - Assign employees to projects
  - View project assignments
  - Manage employee-project relationships

- Dashboard
  - Total employees
  - Total projects
  - Total assignments
  - Total tasks

- Authentication
  - Login functionality
  - Logout functionality

- REST API
  - Frontend communicates with backend through REST APIs

---------------

#Technology Stack

#Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Fetch API

#Backend
- Java
- Spring Boot
- Spring Web
- Spring Data JPA
- Hibernate
- REST APIs

#Database
- MySQL

#Tools
- Maven
- Git
- GitHub
- Visual Studio Code

---------------

#Project Architecture
```text
Employee & Project Management System
│
├── Frontend
│   └── React.js
│       │
│       └── REST API
│
├── Backend
│   └── Spring Boot
│       ├── Controllers
│       ├── Services
│       ├── Repositories
│       └── Entities
│
└── Database
    └── MySQL

------------------------

#Project Structure

employee-project-management/
│
├── backend/
│   └── employee-management/
│       ├── src/
│       │   └── main/
│       │       ├── java/
│       │       │   └── com/epm/employee_management/
│       │       │       ├── controller/
│       │       │       ├── entity/
│       │       │       ├── repository/
│       │       │       ├── service/
│       │       │       └── config/
│       │       │
│       │       └── resources/
│       │           └── application.properties
│       │
│       └── pom.xml
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── App.js
│   │   ├── Login.js
│   │   ├── Employees.js
│   │   ├── Projects.js
│   │   ├── Tasks.js
│   │   ├── Assignments.js
│   │   └── ...
│   │
│   └── package.json
│
├── .gitignore
└── README.md
