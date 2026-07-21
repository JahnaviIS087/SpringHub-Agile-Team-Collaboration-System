const API = "http://localhost:5000/api/tasks";

function getToken() {
  return localStorage.getItem("token");
}

// Signup
function signup() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("signupEmail").value;
  const password = document.getElementById("signupPassword").value;

  fetch("http://localhost:5000/api/auth/signup", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({ name, email, password }),
  }).then(res => res.json())
    .then(data => alert(data));
}

// Login
function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  fetch("http://localhost:5000/api/auth/login", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({ email, password }),
  })
    .then(res => res.json())
    .then(data => {
      if (data.token) {
        localStorage.setItem("token", data.token);
        alert("Login success");
        loadTasks();
      } else {
        alert(data);
      }
    });
}

// Logout
function logout() {
  localStorage.removeItem("token");
  alert("Logged out");
}

// Load tasks
function loadTasks() {
  fetch(API, {
    headers: { Authorization: getToken() },
  })
    .then(res => res.json())
    .then(data => {
      const list = document.getElementById("taskList");
      list.innerHTML = "";

      data.forEach(task => {
        const li = document.createElement("li");
        li.innerText = task.title;

        const del = document.createElement("button");
        del.innerText = "X";

        del.onclick = () => {
          fetch(`${API}/${task._id}`, {
            method: "DELETE",
            headers: { Authorization: getToken() },
          }).then(() => loadTasks());
        };

        li.appendChild(del);
        list.appendChild(li);
      });
    });
}

// Add task
function addTask() {
  const title = document.getElementById("taskInput").value;
  const priority = document.getElementById("priority").value;
  const deadline = document.getElementById("deadline").value;

  fetch(API, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: getToken(),
    },
    body: JSON.stringify({ title, priority, deadline }),
  }).then(() => loadTasks());
}