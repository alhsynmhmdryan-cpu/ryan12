const STORAGE_KEY = "tarmeez_todo_tasks_v1";

let tasks = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [
  { id: 1, title: "قراءة كتاب", date: "2026-12-03", completed: false },
  { id: 2, title: "دراسة", date: "2026-12-03", completed: false },
  { id: 3, title: "تمارين رياضة", date: "2026-12-03", completed: true }
];

let editingTaskId = null;

const tasksListEl = document.getElementById("tasksList");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskModal = document.getElementById("taskModal");
const modalTitle = document.getElementById("modalTitle");
const taskForm = document.getElementById("taskForm");
const taskTitleInput = document.getElementById("taskTitle");
const taskDateInput = document.getElementById("taskDate");
const cancelBtn = document.getElementById("cancelBtn");

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function renderTasks() {
  tasksListEl.innerHTML = "";

  if (tasks.length === 0) {
    tasksListEl.innerHTML = `<p style="padding: 24px; text-align: center; color: #6b7280;">لا توجد مهام حالياً، أضف مهمة جديدة من زر (+)</p>`;
    return;
  }

  tasks.forEach((task) => {
    const taskEl = document.createElement("div");
    taskEl.className = `task-item ${task.completed ? "completed" : ""}`;

    taskEl.innerHTML = `
      <div class="task-actions">
        <button class="action-btn btn-edit" onclick="openEditModal(${task.id})" title="تعديل">
          <i class="fa-solid fa-pen"></i>
        </button>
        <button class="action-btn btn-complete" onclick="toggleComplete(${task.id})" title="إتمام المهمة">
          <i class="fa-solid fa-check"></i>
        </button>
        <button class="action-btn btn-delete" onclick="deleteTask(${task.id})" title="حذف">
          <i class="fa-solid fa-trash"></i>
        </button>
      </div>

      <div class="task-info">
        <div class="task-title">${escapeHTML(task.title)}</div>
        <div class="task-date">
          <span>${task.date}</span>
          <i class="fa-regular fa-calendar-days"></i>
        </div>
      </div>
    `;

    tasksListEl.appendChild(taskEl);
  });
}

function escapeHTML(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function openAddModal() {
  editingTaskId = null;
  modalTitle.textContent = "إضافة مهمة جديدة";
  taskTitleInput.value = "";
  taskDateInput.value = new Date().toISOString().split("T")[0];
  taskModal.classList.remove("hidden");
  taskTitleInput.focus();
}

function openEditModal(id) {
  const task = tasks.find((t) => t.id === id);
  if (!task) return;

  editingTaskId = id;
  modalTitle.textContent = "تعديل المهمة";
  taskTitleInput.value = task.title;
  taskDateInput.value = task.date;
  taskModal.classList.remove("hidden");
  taskTitleInput.focus();
}

function closeModal() {
  taskModal.classList.add("hidden");
  taskForm.reset();
  editingTaskId = null;
}

function toggleComplete(id) {
  tasks = tasks.map((task) =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );
  saveTasks();
  renderTasks();
}

function deleteTask(id) {
  const task = tasks.find((t) => t.id === id);
  if (!task) return;

  const confirmed = confirm(`هل أنت متأكد من حذف المهمة: "${task.title}"؟`);
  if (!confirmed) return;

  tasks = tasks.filter((t) => t.id !== id);
  saveTasks();
  renderTasks();
}

taskForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const title = taskTitleInput.value.trim();
  const date = taskDateInput.value;

  if (!title || !date) return;

  if (editingTaskId !== null) {
    tasks = tasks.map((task) =>
      task.id === editingTaskId ? { ...task, title, date } : task
    );
  } else {
    const newTask = {
      id: Date.now(),
      title,
      date,
      completed: false
    };
    tasks.push(newTask);
  }

  saveTasks();
  renderTasks();
  closeModal();
});

addTaskBtn.addEventListener("click", openAddModal);
cancelBtn.addEventListener("click", closeModal);

taskModal.addEventListener("click", (e) => {
  if (e.target === taskModal) closeModal();
});

renderTasks();