const taskForm = document.getElementById('taskForm');
const taskInput = document.getElementById('taskInput');
const taskListEl = document.getElementById('taskList');
const emptyHint = document.getElementById('emptyHint');

let tasks = [];

function loadTasks() {
  const raw = localStorage.getItem('tasks');
  tasks = raw ? JSON.parse(raw) : [];
}

function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2,7);
}

function renderTasks() {
  taskListEl.innerHTML = '';
  if (tasks.length === 0) {
    emptyHint.style.display = 'block';
    return;
  } else {
    emptyHint.style.display = 'none';
  }

  tasks.forEach(task => {
    const li = document.createElement('li');
    li.className = 'task-item' + (task.completed ? ' completed' : '');

    const span = document.createElement('span');
    span.className = 'text';
    span.textContent = task.text;

    const completeBtn = document.createElement('button');
    completeBtn.className = 'action-btn';
    completeBtn.textContent = task.completed ? 'Undo' : 'Done';
    completeBtn.addEventListener('click', () => toggleComplete(task.id));

    const delBtn = document.createElement('button');
    delBtn.className = 'action-btn';
    delBtn.textContent = 'Delete';
    delBtn.addEventListener('click', () => deleteTask(task.id));

    li.appendChild(span);
    li.appendChild(completeBtn);
    li.appendChild(delBtn);

    taskListEl.appendChild(li);
  });
}

function addTask(text) {
  const trimmed = text.trim();
  if (!trimmed) return;
  const newTask = { id: uid(), text: trimmed, completed: false };
  tasks.push(newTask);
  saveTasks();
  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  saveTasks();
  renderTasks();
}

function toggleComplete(id) {
  tasks = tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
  saveTasks();
  renderTasks();
}

taskForm.addEventListener('submit', (e) => {
  e.preventDefault();
  addTask(taskInput.value);
  taskInput.value = '';
});

loadTasks();
renderTasks();
