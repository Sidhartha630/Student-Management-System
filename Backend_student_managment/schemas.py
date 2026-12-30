from pydantic import BaseModel, EmailStr, Field


# Create student schema
class StudentCreate(BaseModel):

    name: str

    email: EmailStr

    age: int = Field(gt=0, le=120)

    course: str

    marks: float = Field(ge=0, le=100)


# Update student schema
class StudentUpdate(BaseModel):

    name: str | None = None

    email: EmailStr | None = None

    age: int | None = Field(default=None, gt=0, le=120)

    course: str | None = None

    marks: float | None = Field(default=None, ge=0, le=100)


# Response schema
class StudentResponse(BaseModel):

    id: int

    name: str

    email: EmailStr

    age: int

    course: str

    marks: float

    class Config:
        from_attributes = True