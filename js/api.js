// api.js: talks to the API. Nothing else.
const API_URL = "https://dummyjson.com/todos?limit=10";

export async function fetchTasks() {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Request failed");
  }
  const data = await response.json();

  // this API calls the title "todo", so we rename it to "title"
  return data.todos.map((item) => ({
    id: item.id,
    title: item.todo,
    completed: item.completed,
  }));
}
