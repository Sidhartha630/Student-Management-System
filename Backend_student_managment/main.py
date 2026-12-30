
from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

import models
import schemas

from database import engine, get_db


# Create FastAPI application
app = FastAPI(title="Student Management System")


# Frontend connection using CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Home API
@app.get("/")
def home():
    return {
        "message": "Welcome to Student Management System"
    }


# 1. CREATE STUDENT
@app.post("/students", response_model=schemas.StudentResponse)
def create_student(
    student: schemas.StudentCreate,
    db: Session = Depends(get_db)
):

    existing_student = db.query(models.Student).filter(
        models.Student.email == student.email
    ).first()

    if existing_student:
        raise HTTPException(
            status_code=400,
            detail="Email already exists"
        )

    new_student = models.Student(
        name=student.name,
        email=student.email,
        age=student.age,
        course=student.course,
        marks=student.marks
    )

    db.add(new_student)
    db.commit()
    db.refresh(new_student)

    return new_student


# 2. READ ALL STUDENTS
@app.get("/students", response_model=list[schemas.StudentResponse])
def get_students(db: Session = Depends(get_db)):

    students = db.query(models.Student).all()

    return students


# 3. READ STUDENT BY ID
@app.get("/students/{student_id}", response_model=schemas.StudentResponse)
def get_student(
    student_id: int,
    db: Session = Depends(get_db)
):

    student = db.query(models.Student).filter(
        models.Student.id == student_id
    ).first()

    if student is None:
        raise HTTPException(
            status_code=404,
            detail="Student not found"
        )

    return student


# 4. UPDATE STUDENT
@app.put("/students/{student_id}", response_model=schemas.StudentResponse)
def update_student(
    student_id: int,
    student_data: schemas.StudentUpdate,
    db: Session = Depends(get_db)
):

    student = db.query(models.Student).filter(
        models.Student.id == student_id
    ).first()

    if student is None:
        raise HTTPException(
            status_code=404,
            detail="Student not found"
        )

    update_data = student_data.model_dump(exclude_unset=True)

    for key, value in update_data.items():

        if value is not None:
            setattr(student, key, value)

    db.commit()
    db.refresh(student)

    return student


# 5. DELETE STUDENT
@app.delete("/students/{student_id}")
def delete_student(
    student_id: int,
    db: Session = Depends(get_db)
):

    student = db.query(models.Student).filter(
        models.Student.id == student_id
    ).first()

    if student is None:
        raise HTTPException(
            status_code=404,
            detail="Student not found"
        )

    db.delete(student)
    db.commit()

    return {
        "message": "Student deleted successfully"
    }


# 6. AVERAGE MARKS
@app.get("/average-marks")
def average_marks(db: Session = Depends(get_db)):

    students = db.query(models.Student).all()

    if not students:
        return {"average_marks": 0}

    average = sum(s.marks for s in students) / len(students)

    return {"average_marks": round(average, 2)}


# 7. TOPPER
@app.get("/topper")
def topper(db: Session = Depends(get_db)):

    student = db.query(models.Student).order_by(
        models.Student.marks.desc()
    ).first()

    if student is None:
        raise HTTPException(
            status_code=404,
            detail="No students available"
        )

    return student
