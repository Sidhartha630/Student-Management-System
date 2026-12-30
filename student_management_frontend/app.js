
const API_URL = "http://127.0.0.1:8000";

let students = [];

// Get HTML element
const $ = (id) => document.getElementById(id);

// Show messages
function showMessage(message, isError = false) {
    $("message").textContent = message;
    $("message").style.color = isError ? "red" : "green";
}

// Read backend response safely
async function readResponse(response) {
    const data = await response.json();

    if (!response.ok) {
        let detail = data.detail;

        if (Array.isArray(detail)) {
            detail = detail.map(error => {
                const field = error.loc?.slice(1).join(".") || "Field";
                return `${field}: ${error.msg}`;
            }).join(" | ");
        }

        throw new Error(
            typeof detail === "string"
                ? detail
                : "Request failed. Please check the entered details."
        );
    }

    return data;
}

// Open student popup
function openModal(student = null) {
    $("student-form").reset();
    $("student-id").value = "";

    if (student) {
        $("modal-title").textContent = "Edit Student";
        $("save-btn").textContent = "Update Student";

        $("student-id").value = student.id;
        $("name").value = student.name;
        $("email").value = student.email;
        $("age").value = student.age;
        $("course").value = student.course;
        $("marks").value = student.marks;
    } else {
        $("modal-title").textContent = "Add Student";
        $("save-btn").textContent = "Save Student";
    }

    $("modal-backdrop").classList.add("show");
}

// Close popup
function closeModal() {
    $("modal-backdrop").classList.remove("show");
}

// Add student button
$("add-student-btn").addEventListener("click", () => {
    openModal();
});

// Close buttons
$("close-modal").addEventListener("click", closeModal);
$("cancel-btn").addEventListener("click", closeModal);

// Close popup by clicking outside
$("modal-backdrop").addEventListener("click", function(event) {
    if (event.target === this) {
        closeModal();
    }
});

// Close popup using Escape key
document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        closeModal();
    }
});

// Check backend connection
async function checkConnection() {
    try {
        const response = await fetch(`${API_URL}/`);

        if (!response.ok) {
            throw new Error("Backend not available");
        }

        $("connection-status").textContent = "Connected";
        $("connection-status").style.color = "green";

    } catch (error) {
        $("connection-status").textContent = "Disconnected";
        $("connection-status").style.color = "red";

        showMessage(
            "Backend is not running. Please start FastAPI.",
            true
        );
    }
}

// Load all students
async function loadStudents() {
    try {
        const response = await fetch(`${API_URL}/students`);
        students = await readResponse(response);

        displayStudents();
        await updateDashboard();

    } catch (error) {
        $("students-table").innerHTML =
            `<tr><td colspan="7">Unable to load student records.</td></tr>`;

        showMessage(error.message, true);
    }
}

// Display student records
function displayStudents() {
    const table = $("students-table");
    const search = $("search-input").value.toLowerCase();

    table.innerHTML = "";

    const filteredStudents = students.filter(student =>
        String(student.name).toLowerCase().includes(search) ||
        String(student.email).toLowerCase().includes(search) ||
        String(student.course).toLowerCase().includes(search) ||
        String(student.id).includes(search)
    );

    if (filteredStudents.length === 0) {
        table.innerHTML =
            `<tr><td colspan="7">No students found.</td></tr>`;
    }

    filteredStudents.forEach(student => {
        const row = document.createElement("tr");

        const values = [
            student.id,
            student.name,
            student.email,
            student.age,
            student.course,
            student.marks
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value ?? "";
            row.appendChild(cell);
        });

        // Edit button
        const actionCell = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "outline-btn";

        editButton.addEventListener("click", () => {
            openModal(student);
        });

        // Delete button
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "outline-btn";

        deleteButton.addEventListener("click", () => {
            deleteStudent(student.id);
        });

        actionCell.append(editButton, deleteButton);
        row.appendChild(actionCell);

        table.appendChild(row);
    });

    $("result-count").textContent =
        `${filteredStudents.length} students`;
}

// Add or update student
$("student-form").addEventListener("submit", async function(event) {
    event.preventDefault();

    const id = $("student-id").value;

    // Data matching your FastAPI schemas
    const studentData = {
        name: $("name").value.trim(),
        email: $("email").value.trim(),
        age: Number($("age").value),
        course: $("course").value.trim(),
        marks: Number($("marks").value)
    };

    // Frontend validation
    if (!studentData.name || !studentData.email || !studentData.course) {
        showMessage("Please fill in all fields.", true);
        return;
    }

    if (!Number.isInteger(studentData.age) ||
        studentData.age < 1 || studentData.age > 120) {
        showMessage("Please enter a valid age.", true);
        return;
    }

    if (!Number.isFinite(studentData.marks) ||
        studentData.marks < 0 || studentData.marks > 100) {
        showMessage("Marks must be between 0 and 100.", true);
        return;
    }

    const url = id
        ? `${API_URL}/students/${id}`
        : `${API_URL}/students`;

    const method = id ? "PUT" : "POST";

    $("save-btn").disabled = true;

    try {
        const response = await fetch(url, {
            method: method,
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(studentData)
        });

        await readResponse(response);

        closeModal();

        showMessage(
            id
                ? "Student updated successfully!"
                : "Student added successfully!"
        );

        await loadStudents();

    } catch (error) {
        showMessage(error.message, true);
        console.error("Student error:", error);

    } finally {
        $("save-btn").disabled = false;
    }
});

// Delete student
async function deleteStudent(id) {
    const confirmDelete = confirm(
        "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) return;

    try {
        const response = await fetch(`${API_URL}/students/${id}`, {
            method: "DELETE"
        });

        await readResponse(response);

        showMessage("Student deleted successfully!");
        await loadStudents();

    } catch (error) {
        showMessage(error.message, true);
    }
}

// Update dashboard
async function updateDashboard() {
    $("total-count").textContent = students.length;

    if (students.length === 0) {
        $("average-count").textContent = "0";
        $("topper-name").textContent = "-";
        return;
    }

    try {
        // Average marks API
        const averageResponse = await fetch(`${API_URL}/average-marks`);
        const averageData = await readResponse(averageResponse);

        $("average-count").textContent =
            averageData.average_marks;

        // Topper API
        const topperResponse = await fetch(`${API_URL}/topper`);
        const topperData = await readResponse(topperResponse);

        $("topper-name").textContent =
            topperData.name || "-";

    } catch (error) {
        console.error("Dashboard error:", error);
    }
}

// Search students
$("search-input").addEventListener("input", displayStudents);

// Refresh student list
$("refresh-btn").addEventListener("click", loadStudents);

// Start application
checkConnection();
loadStudents();
