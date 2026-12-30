# Student Management System

## Project Overview

The Student Management System is a web-based application developed using Python and FastAPI. It helps manage student information efficiently through APIs and a simple frontend interface.

This project demonstrates backend development, REST API creation, database integration, and frontend-backend communication.

## Technologies Used

- **Backend:** Python, FastAPI
- **Database:** SQLite
- **ORM:** SQLAlchemy
- **Frontend:** HTML, CSS, JavaScript
- **API Testing:** Swagger UI
- **IDE:** Visual Studio Code
- **Version Control:** Git and GitHub

## Features

- Add new student details.
- View all registered students.
- Search student information.
- Update student details.
- Delete student records.
- Store and manage student information in a database.
- REST API integration with frontend.

## Project Structure

```text
Student-Management-System/
│
├── backend/
│   ├── main.py
│   ├── models.py
│   ├── schemas.py
│   ├── database.py
│   └── requirements.txt
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Sidhartha630/Student-Management-System.git
```

### 2. Navigate to the Project

```bash
cd Student-Management-System
```

### 3. Create Virtual Environment

```bash
python -m venv venv
```

### 4. Activate Virtual Environment

Windows:

```bash
venv\Scripts\activate
```

### 5. Install Dependencies

```bash
pip install -r backend/requirements.txt
```

### 6. Run the FastAPI Application

```bash
cd backend
uvicorn main:app --reload
```

### 7. Open API Documentation

Visit:

http://127.0.0.1:8000/docs

## Learning Outcomes

- Understanding FastAPI fundamentals.
- Building REST APIs.
- Performing CRUD operations.
- Working with SQLAlchemy.
- Connecting frontend with backend APIs.
- Understanding Git and GitHub workflows.

## Future Improvements

- User authentication and login system.
- Admin dashboard.
- Student attendance management.
- Student performance reports.
- Improved UI and responsive design.

## Author

**Sidhartha**

GitHub: https://github.com/Sidhartha630

---

⭐ If you find this project useful, feel free to explore and share your feedback!