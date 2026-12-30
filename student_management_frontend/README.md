# Student Management System — Frontend

A responsive HTML, CSS and JavaScript frontend for a FastAPI Student Management System.

## Run the frontend
1. Extract this ZIP file.
2. Open the extracted folder in VS Code.
3. Start your FastAPI backend.
4. Open `index.html` in a browser (VS Code Live Server is recommended).

## Expected FastAPI endpoints
This frontend expects these CRUD routes:

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/students` | List all students |
| POST | `/students` | Create a student |
| PUT | `/students/{id}` | Update a student |
| DELETE | `/students/{id}` | Delete a student |

Expected student JSON:
```json
{
  "name": "Ananya Rao",
  "roll_number": "22AIML001",
  "email": "ananya@example.com",
  "department": "AIML",
  "year": 4
}
```
The list endpoint should return an array of student objects. Each student should include `id` (or `student_id`) plus the fields above.

## Connect to FastAPI
The default API URL is `http://127.0.0.1:8000`. If your backend uses another address, edit `API_BASE_URL` at the top of `app.js`.

## Enable CORS in FastAPI
If frontend requests are blocked by CORS, add this to your FastAPI `main.py`:

```python
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # For local development only
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

Place the middleware after `app = FastAPI(...)`. For production, replace `["*"]` with your actual frontend origin.

## Important
This is the frontend only. Your FastAPI backend must implement the endpoints and JSON fields listed above. If your backend uses different route names or field names, update `API_URL` and the payload/rendering logic in `app.js`.
