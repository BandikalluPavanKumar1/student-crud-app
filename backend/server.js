const API_URL = "http://localhost:5000/students";

const form = document.getElementById("studentForm");
const nameInput = document.getElementById("name");
const ageInput = document.getElementById("age");
const table = document.getElementById("studentTable");

let editId = null;

document.addEventListener("DOMContentLoaded", getStudents);
form.addEventListener("submit", handleSubmit);

function getStudents() {
  fetch(API_URL)
    .then(res => res.json())
    .then(data => {
      table.innerHTML = "";
      data.forEach(student => {
        table.innerHTML += `
          <tr>
            <td>${student.name}</td>
            <td>${student.age}</td>
            <td>
              <button class="edit" onclick="editStudent(${student.id}, '${student.name}', ${student.age})">Edit</button>
              <button class="delete" onclick="deleteStudent(${student.id})">Delete</button>
            </td>
          </tr>
        `;
      });
    });
}

function handleSubmit(e) {
  e.preventDefault();

  const studentData = {
    name: nameInput.value,
    age: ageInput.value
  };

  if (editId) {
    fetch(`${API_URL}/${editId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(studentData)
    }).then(() => {
      editId = null;
      form.querySelector("button").textContent = "Add Student";
      clearForm();
      getStudents();
    });
  } else {
    fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(studentData)
    }).then(() => {
      clearForm();
      getStudents();
    });
  }
}

function editStudent(id, name, age) {
  editId = id;
  nameInput.value = name;
  ageInput.value = age;
  form.querySelector("button").textContent = "Update Student";
}

function deleteStudent(id) {
  fetch(`${API_URL}/${id}`, {
    method: "DELETE"
  }).then(getStudents);
}

function clearForm() {
  nameInput.value = "";
  ageInput.value = "";
}
