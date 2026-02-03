const API_URL = "http://localhost:5000/students";

const form = document.getElementById("studentForm");
const nameInput = document.getElementById("name");
const ageInput = document.getElementById("age");
const table = document.getElementById("studentTable");
const searchInput = document.getElementById("searchInput");

let allStudents = [];
let editId = null;

/* =====================
   LOAD STUDENTS
===================== */
document.addEventListener("DOMContentLoaded", getStudents);
form.addEventListener("submit", handleSubmit);

/* =====================
   FETCH & RENDER
===================== */
function getStudents() {
  fetch(API_URL)
    .then(res => res.json())
    .then(data => {
      allStudents = data;
      renderStudents(data);
    });
}

function renderStudents(students) {
  table.innerHTML = "";

  students.forEach(student => {
    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${student.name}</td>
      <td>${student.age}</td>
      <td>
        <button class="edit">Edit</button>
        <button class="delete">Delete</button>
      </td>
    `;

    // Edit
    tr.querySelector(".edit").addEventListener("click", () => {
      startEdit(student);
    });

    // Delete
    tr.querySelector(".delete").addEventListener("click", () => {
      deleteStudent(student.id);
    });

    table.appendChild(tr);
  });
}

/* =====================
   ADD / UPDATE
===================== */
function handleSubmit(e) {
  e.preventDefault();

  const studentData = {
    name: nameInput.value.trim(),
    age: ageInput.value.trim()
  };

  if (!studentData.name || !studentData.age) {
    alert("Please fill all fields");
    return;
  }

  // UPDATE MODE
  if (editId !== null) {
    fetch(`${API_URL}/${editId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(studentData)
    }).then(() => {
      resetForm();
      getStudents();
    });
  }
  // ADD MODE
  else {
    fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(studentData)
    }).then(() => {
      resetForm();
      getStudents();
    });
  }
}

/* =====================
   EDIT MODE
===================== */
function startEdit(student) {
  editId = student.id;
  nameInput.value = student.name;
  ageInput.value = student.age;
  form.querySelector("button").textContent = "Update Student";
}

/* =====================
   DELETE
===================== */
function deleteStudent(id) {
  fetch(`${API_URL}/${id}`, {
    method: "DELETE"
  }).then(getStudents);
}

/* =====================
   SEARCH
===================== */
searchInput.addEventListener("keyup", () => {
  const value = searchInput.value.toLowerCase();

  const filtered = allStudents.filter(student =>
    student.name.toLowerCase().includes(value)
  );

  renderStudents(filtered);
});

/* =====================
   RESET FORM
===================== */
function resetForm() {
  editId = null;
  nameInput.value = "";
  ageInput.value = "";
  form.querySelector("button").textContent = "Add Student";
}
