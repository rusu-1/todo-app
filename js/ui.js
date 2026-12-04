// ui.js: builds and updates the HTML. Nothing else.
const list = document.querySelector("#task-list");
const count = document.querySelector("#count");
const statusText = document.querySelector("#status");
const formError = document.querySelector("#form-error");
const addButton = document.querySelector("#add-button");

export function showStatus(message, isError = false) {
  statusText.textContent = message;
  statusText.classList.toggle("error", isError);
}

export function showFormError(message) {
  formError.textContent = message;
}

export function enableForm() {
  addButton.disabled = false;
}

export function renderTasks(tasks, onToggle, onDelete) {
  list.innerHTML = ""; // clear the old list before drawing again

  tasks.forEach((task) => {
    list.appendChild(createTaskItem(task, onToggle, onDelete));
  });

  const done = tasks.filter((task) => task.completed).length;
  count.textContent = `${done} of ${tasks.length} completed`;

  showStatus(tasks.length === 0 ? "No tasks yet. Add one above." : "");
}

function createTaskItem(task, onToggle, onDelete) {
  const item = document.createElement("li");
  if (task.completed) {
    item.classList.add("completed");
  }

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = task.completed;
  checkbox.setAttribute("aria-label", "Mark complete");
  checkbox.addEventListener("change", () => onToggle(task.id));

  const title = document.createElement("span");
  title.textContent = task.title; // textContent never runs typed HTML

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.textContent = "Delete";
  deleteButton.addEventListener("click", () => onDelete(task.id));

  item.append(checkbox, title, deleteButton);
  return item;
}
