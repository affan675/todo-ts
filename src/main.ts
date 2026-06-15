// ---------- Types ----------
type Todo = {
  id: number;
  text: string;
  completed: boolean;
};

type Filter = 'all' | 'active' | 'completed';

// ---------- State ----------
let todos: Todo[] = [];
let currentFilter: Filter = 'all';

// ---------- DOM Elements ----------
const todoInput = document.getElementById('todo-input') as HTMLInputElement;
const addButton = document.getElementById('add-btn') as HTMLButtonElement;
const todoList = document.getElementById('todo-list') as HTMLUListElement;
const filterButtons = document.querySelectorAll('.filter-btn') as NodeListOf<HTMLButtonElement>;

// ---------- Helpers ----------
const STORAGE_KEY = 'typed_todos';

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// ---------- Local Storage ----------
function saveToLocalStorage(): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

function loadFromLocalStorage(): Todo[] {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return [];

  try {
    const parsed = JSON.parse(raw);
    if (
      Array.isArray(parsed) &&
      parsed.every(
        (item) =>
          typeof item.id === 'number' &&
          typeof item.text === 'string' &&
          typeof item.completed === 'boolean'
      )
    ) {
      return parsed as Todo[];
    }
  } catch (e) {
    // corrupted data
  }
  return [];
}

// ---------- Todo Operations ----------
function addTodo(text: string): void {
  const newTodo: Todo = {
    id: Date.now(),
    text: text.trim(),
    completed: false,
  };
  todos.push(newTodo);
  saveToLocalStorage();
  renderTodos();
}

function deleteTodo(id: number): void {
  todos = todos.filter((todo) => todo.id !== id);
  saveToLocalStorage();
  renderTodos();
}

function toggleComplete(id: number): void {
  const todo = todos.find((t) => t.id === id);
  if (todo) {
    todo.completed = !todo.completed;
    saveToLocalStorage();
    renderTodos();
  }
}

// ---------- Rendering ----------
function renderTodos(): void {
  let filteredTodos: Todo[];

  if (currentFilter === 'active') {
    filteredTodos = todos.filter((t) => !t.completed);
  } else if (currentFilter === 'completed') {
    filteredTodos = todos.filter((t) => t.completed);
  } else {
    filteredTodos = todos;
  }

  todoList.innerHTML = '';

  filteredTodos.forEach((todo) => {
    const li = document.createElement('li');
    li.className = todo.completed ? 'completed' : '';

    li.innerHTML = `
      <input type="checkbox" ${todo.completed ? 'checked' : ''} data-id="${todo.id}">
      <span>${escapeHtml(todo.text)}</span>
      <button class="delete-btn" data-id="${todo.id}">✖</button>
    `;

    todoList.appendChild(li);
  });

  attachEventDelegation();
}

// ---------- Event Handling ----------
function attachEventDelegation(): void {
  // Remove old listener to avoid duplicates
  todoList.removeEventListener('click', handleListClick);
  todoList.addEventListener('click', handleListClick);
}

function handleListClick(e: Event): void {
  const target = e.target as HTMLElement;

  // Checkbox
  const checkbox = target.closest('input[type="checkbox"]') as HTMLInputElement | null;
  if (checkbox && checkbox.dataset.id) {
    toggleComplete(Number(checkbox.dataset.id));
    return;
  }

  // Delete button
  const deleteBtn = target.closest('.delete-btn') as HTMLButtonElement | null;
  if (deleteBtn && deleteBtn.dataset.id) {
    deleteTodo(Number(deleteBtn.dataset.id));
  }
}

// ---------- Initialization ----------
function init(): void {
  todos = loadFromLocalStorage();

  addButton.addEventListener('click', () => {
    const text = todoInput.value;
    if (text.trim()) {
      addTodo(text);
      todoInput.value = '';
    }
  });

  todoInput.addEventListener('keypress', (e: KeyboardEvent) => {
    if (e.key === 'Enter' && todoInput.value.trim()) {
      addTodo(todoInput.value);
      todoInput.value = '';
    }
  });

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      // Remove active class from all filter buttons
      filterButtons.forEach((b) => b.classList.remove('active'));
      // Set active class on clicked button
      btn.classList.add('active');

      currentFilter = btn.dataset.filter as Filter;
      renderTodos();
    });
  });

  renderTodos();
}

init();