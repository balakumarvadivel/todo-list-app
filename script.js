const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const clearCompletedBtn = document.getElementById("clearCompleted");

// Load tasks on page load
document.addEventListener("DOMContentLoaded", loadTasks);

// Add task
addTaskBtn.addEventListener("click", addTask);
taskInput.addEventListener("keypress", e => {
    if (e.key === "Enter") addTask();
});

function addTask() {
    const taskText = taskInput.value.trim();
    if (taskText === "") return;

    const task = {
        id: Date.now(),
        text: taskText,
        completed: false,
        time: new Date().toLocaleString()
    };

    saveTask(task);
    renderTask(task);
    taskInput.value = "";
}

// Render task
function renderTask(task) {
    const li = document.createElement("li");
    li.dataset.id = task.id;
    if (task.completed) li.classList.add("completed");

    const taskInfo = document.createElement("div");
    taskInfo.className = "task-info";

    const span = document.createElement("span");
    span.textContent = task.text;
    span.addEventListener("click", () => toggleTask(task.id));

    const time = document.createElement("small");
    time.className = "task-time";
    time.textContent = task.time;

    taskInfo.appendChild(span);
    taskInfo.appendChild(time);

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";
    deleteBtn.addEventListener("click", () => deleteTask(task.id));

    li.appendChild(taskInfo);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
}

// Toggle completed
function toggleTask(id) {
    const tasks = getTasks();
    tasks.forEach(task => {
        if (task.id === id) task.completed = !task.completed;
    });
    localStorage.setItem("tasks", JSON.stringify(tasks));
    refreshUI();
}

// Delete task
function deleteTask(id) {
    let tasks = getTasks();
    tasks = tasks.filter(task => task.id !== id);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    refreshUI();
}

// Clear completed tasks
clearCompletedBtn.addEventListener("click", () => {
    let tasks = getTasks();
    tasks = tasks.filter(task => !task.completed);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    refreshUI();
});

// LocalStorage helpers
function saveTask(task) {
    const tasks = getTasks();
    tasks.push(task);
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function getTasks() {
    return JSON.parse(localStorage.getItem("tasks")) || [];
}

function loadTasks() {
    getTasks().forEach(renderTask);
}

function refreshUI() {
    taskList.innerHTML = "";
    loadTasks();
}
