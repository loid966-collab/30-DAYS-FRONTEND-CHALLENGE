// 1. DOM Element References
const todoForm = document.getElementById('todo-form');
const taskInput = document.getElementById('task-input');
const todoList = document.getElementById('todo-list');
const taskCounter = document.getElementById('task-counter');
const errorMessage = document.getElementById('error-message');
const clearBtn = document.getElementById('clear-btn');

// 2. Application State & Storage
const STORAGE_KEY = 'todo_app_tasks_v1';
let tasks = loadTasks();

// Stores a backup snapshot of tasks so the user can undo a delete
let lastDeletedBackup = null;
let undoTimeout = null;

// Loads saved tasks from localStorage (returns an array)
function loadTasks() {
  try {
    const rawData = localStorage.getItem(STORAGE_KEY);
    return rawData ? JSON.parse(rawData) : [];
  } catch (error) {
    console.error('Failed to load tasks from storage:', error);
    return [];
  }
}

// Saves the current tasks array to localStorage
function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

// 3. Helper Functions (Parameters & Return Values)
// Validates user input and returns an error message string (or empty string if valid)
function validateTaskInput(text) {
  if (text === '') {
    return 'Please enter a task before adding.';
  } else if (
    tasks.some((task) => !task.completed && task.text.toLowerCase() === text.toLowerCase())
  ) {
    return 'That task is already on your list.';
  } else {
    return '';
  }
}

// Counts active tasks in an array and returns a formatted status string
function formatCounterText(taskList) {
  const remaining = taskList.filter((task) => !task.completed).length;

  if (remaining === 1) {
    return '1 task remaining';
  } else {
    return `${remaining} tasks remaining`;
  }
}

// Creates and returns a single <li> DOM element for a given task object
function createTaskElement(task) {
  const li = document.createElement('li');
  li.dataset.id = task.id;
  li.tabIndex = 0;

  if (task.completed) {
    li.classList.add('completed');
  }

  // Task label span
  const textSpan = document.createElement('span');
  textSpan.className = 'task-text';
  textSpan.textContent = task.text;

  // Individual delete button
  const deleteBtn = document.createElement('button');
  deleteBtn.type = 'button';
  deleteBtn.className = 'delete-btn';
  deleteBtn.innerHTML = '&times;';
  deleteBtn.setAttribute('aria-label', `Delete ${task.text}`);

  li.append(textSpan, deleteBtn);
  return li;
}

// 4. Undo Toast Banner
const undoBanner = document.createElement('div');
undoBanner.className = 'undo-banner hidden';
undoBanner.innerHTML = `
  <span id="undo-message">Task deleted</span>
  <button type="button" id="undo-btn">Undo</button>
`;
clearBtn.insertAdjacentElement('afterend', undoBanner);

const undoMessage = document.getElementById('undo-message');
const undoBtn = document.getElementById('undo-btn');

// Shows the undo banner for 5 seconds
function showUndoBanner(message) {
  undoMessage.textContent = message;
  undoBanner.classList.remove('hidden');

  clearTimeout(undoTimeout);
  undoTimeout = setTimeout(() => {
    undoBanner.classList.add('hidden');
    lastDeletedBackup = null;
  }, 5000);
}

// Restores the saved task backup when Undo is clicked
function undoLastDelete() {
  if (!lastDeletedBackup) return;

  tasks = lastDeletedBackup;
  lastDeletedBackup = null;

  saveTasks();
  renderAllTasks();

  clearTimeout(undoTimeout);
  undoBanner.classList.add('hidden');
}

// 5. UI Sync & Core Task Actions
function renderAllTasks() {
  todoList.innerHTML = '';
  const fragment = document.createDocumentFragment();

  // Loop through the tasks array to build the list
  for (let i = 0; i < tasks.length; i++) {
    fragment.appendChild(createTaskElement(tasks[i]));
  }

  todoList.appendChild(fragment);
  syncUIState();
}

function syncUIState() {
  const completedCount = tasks.filter((task) => task.completed).length;

  // Update the header counter using the returned string
  taskCounter.textContent = formatCounterText(tasks);

  // Enable or disable the Clear Completed button based on completed tasks
  if (completedCount === 0) {
    clearBtn.disabled = true;
    clearBtn.style.opacity = '0.5';
    clearBtn.style.cursor = 'not-allowed';
  } else {
    clearBtn.disabled = false;
    clearBtn.style.opacity = '1';
    clearBtn.style.cursor = 'pointer';
  }
}

function setError(message) {
  errorMessage.textContent = message;
}

function addTask(text) {
  const newTask = {
    id: String(Date.now()),
    text: text,
    completed: false,
  };

  tasks.push(newTask);
  saveTasks();
  todoList.appendChild(createTaskElement(newTask));
  syncUIState();
}

function toggleTask(id, listItem) {
  const targetTask = tasks.find((task) => task.id === id);
  if (!targetTask) return;

  targetTask.completed = !targetTask.completed;
  listItem.classList.toggle('completed', targetTask.completed);

  saveTasks();
  syncUIState();
}

function deleteSingleTask(id, listItem) {
  lastDeletedBackup = [...tasks];

  tasks = tasks.filter((task) => task.id !== id);
  listItem.remove();

  saveTasks();
  syncUIState();
  showUndoBanner('Task deleted');
}

function clearCompletedTasks() {
  const completedCount = tasks.filter((task) => task.completed).length;
  if (completedCount === 0) return;

  lastDeletedBackup = [...tasks];

  todoList.querySelectorAll('li.completed').forEach((el) => el.remove());
  tasks = tasks.filter((task) => !task.completed);

  saveTasks();
  syncUIState();
  showUndoBanner(`Cleared ${completedCount} completed ${completedCount === 1 ? 'task' : 'tasks'}`);
}

// 6. Event Listeners
// Form submit event with preventDefault() and input validation
todoForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const trimmedValue = taskInput.value.trim();

  // Check input using validateTaskInput()
  const validationError = validateTaskInput(trimmedValue);

  if (validationError !== '') {
    setError(validationError);
    taskInput.focus();
  } else {
    setError('');
    addTask(trimmedValue);
    taskInput.value = '';
    taskInput.focus();
  }
});

// Clear the error message as soon as the user starts typing
taskInput.addEventListener('input', () => {
  if (errorMessage.textContent !== '') {
    setError('');
  }
});

// Click event delegation on the task list (handles both delete and toggle)
todoList.addEventListener('click', (event) => {
  const listItem = event.target.closest('li');
  if (!listItem) return;

  if (event.target.closest('.delete-btn')) {
    deleteSingleTask(listItem.dataset.id, listItem);
  } else {
    toggleTask(listItem.dataset.id, listItem);
  }
});

// Keyboard accessibility for toggling tasks with Enter or Space
todoList.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' || event.key === ' ') {
    const listItem = event.target.closest('li');
    if (!listItem || event.target.classList.contains('delete-btn')) return;

    event.preventDefault();
    toggleTask(listItem.dataset.id, listItem);
  }
});

clearBtn.addEventListener('click', clearCompletedTasks);
undoBtn.addEventListener('click', undoLastDelete);

// 7. Initial App Load
renderAllTasks();
