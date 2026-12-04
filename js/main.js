// main.js: connects api.js and ui.js, and holds the data.
import { fetchTasks } from "./api.js";
import { renderTasks, showStatus, showFormError, enableForm } from "./ui.js";

let tasks = []; // kept in memory only

const form = document.querySelector("#task-form");
const input = document.querySelector("#task-input");

function render() {
  renderTasks(tasks, toggleTask, deleteTask);
}

function addTask(title) {
  // Date.now() gives an id that does not clash with the API ids
  tasks.push({ id: Date.now(), title: title, completed: false });
  render();
}

function toggleTask(id) {
  tasks = tasks.map((task) =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );
  render();
}

function deleteTask(id) {
  tasks = tasks.filter((task) => task.id !== id);
  render();
}

form.addEventListener("submit", (event) => {
  event.preventDefault(); // stop the page from reloading

  const title = input.value.trim(); // spaces only counts as empty
  if (title === "") {
    showFormError("Please enter a task title.");
    return;
  }

  showFormError("");
  addTask(title);
  input.value = "";
});

async function start() {
  try {
    tasks = await fetchTasks();
    render();
    enableForm(); // adding is allowed only after loading succeeds
  } catch (error) {
    showStatus("Could not load tasks. Check your internet and refresh.", true);
  }
}

start();
