// todo.js
export function createTodo(title, description, dueDate, priority, status = "incomplete") {
  return {
    id: crypto.randomUUID(),
    title,
    description,
    dueDate,
    priority,
    status,

    toggleComplete() {
      this.status = this.status === "complete" ? "incomplete" : "complete";
    },
  };
}