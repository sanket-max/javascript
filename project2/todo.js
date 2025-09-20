const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const modeToggle = document.getElementById("modeToggle");

// 🟢 Load tasks & mode from localStorage
document.addEventListener("DOMContentLoaded", () => {
  loadTasks();
  loadMode();
});

// ➕ Add new task
addBtn.addEventListener("click", () => {
  const taskText = taskInput.value.trim();
  if (taskText === "") return;

  createTask(taskText, false);
  saveTasks();
  taskInput.value = "";
});

// ⌨️ Enter key se bhi task add
taskInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    addBtn.click();
  }
});

// 🌙 Mode Toggle
modeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  saveMode();
  modeToggle.textContent = document.body.classList.contains("dark")
    ? "☀️ Light Mode"
    : "🌙 Dark Mode";
});

// 📌 Create task element
function createTask(text, completed) {
  const li = document.createElement("li");
  if (completed) li.classList.add("completed");

  li.innerHTML = `
    <span class="task-name">${text}</span>
    <button class="delete">Delete</button>
  `;

  // ✔ Complete toggle
  li.querySelector(".task-name").addEventListener("click", () => {
    li.classList.toggle("completed");
    saveTasks();
  });

  // ❌ Delete task
  li.querySelector(".delete").addEventListener("click", () => {
    li.remove();
    saveTasks();
  });

  taskList.appendChild(li);
}

// 💾 Save tasks in localStorage
function saveTasks() {
  const tasks = [];
  document.querySelectorAll("#taskList li").forEach((li) => {
    tasks.push({
      text: li.querySelector(".task-name").textContent,
      completed: li.classList.contains("completed"),
    });
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// 📂 Load tasks from localStorage
function loadTasks() {
  const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
  savedTasks.forEach((task) => createTask(task.text, task.completed));
}

// 💾 Save mode (dark/light) in localStorage
function saveMode() {
  const isDark = document.body.classList.contains("dark");
  localStorage.setItem("mode", isDark ? "dark" : "light");
}

// 📂 Load mode
function loadMode() {
  const savedMode = localStorage.getItem("mode");
  if (savedMode === "dark") {
    document.body.classList.add("dark");
    modeToggle.textContent = "☀️ Light Mode";
  }
}
