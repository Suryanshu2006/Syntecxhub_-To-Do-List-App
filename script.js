const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const addBtn = document.getElementById("addBtn");

// Load tasks from localStorage
document.addEventListener("DOMContentLoaded", loadTasks);
addBtn.addEventListener("click", addTask);

function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === "") return;
  const task = { text: taskText, completed: false, completedAt: null };
  saveTask(task);
  renderTask(task);
  taskInput.value = "";
}

function renderTask(task) {
  const li = document.createElement("li");
  if (task.completed) li.classList.add("completed");

  li.innerHTML = `
    <span class="task-text" onclick="toggleComplete(this.parentElement)">${task.text}</span>
    <div class="actions">
      <span onclick="toggleComplete(this.parentElement.parentElement)">✅</span>
      <span onclick="deleteTask(this.parentElement.parentElement)">🗑️</span>
    </div>
  `;

  // If task has a timestamp, show it
  if (task.completed && task.completedAt) {
    const timestamp = document.createElement("span");
    timestamp.className = "timestamp";
    timestamp.textContent = `Completed: ${task.completedAt}`;
    li.appendChild(timestamp);
  }

  taskList.appendChild(li);
}

function toggleComplete(li) {
  li.classList.toggle("completed");

  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  const text = li.querySelector(".task-text").innerText;

  tasks.forEach(task => {
    if (task.text === text) {
      if (li.classList.contains("completed")) {
        task.completed = true;
        task.completedAt = new Date().toLocaleString();
      } else {
        task.completed = false;
        task.completedAt = null;
      }
    }
  });

  localStorage.setItem("tasks", JSON.stringify(tasks));

  // Add or remove timestamp in UI
  let ts = li.querySelector(".timestamp");
  if (li.classList.contains("completed")) {
    if (!ts) {
      ts = document.createElement("span");
      ts.className = "timestamp";
      li.appendChild(ts);
    }
    ts.textContent = `Completed: ${new Date().toLocaleString()}`;
  } else {
    if (ts) ts.remove();
  }
}

function deleteTask(li) {
  const text = li.querySelector(".task-text").innerText;
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks = tasks.filter(task => task.text !== text);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  li.remove();
}

function saveTask(task) {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach(task => renderTask(task));
}