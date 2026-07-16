// projectManager.js

import { createProject } from "./project.js";
import { createTodo } from "./todo.js";
import { loadProjects, saveProjects, loadTodos } from "./storage.js";

// Projects
const projects = loadProjects();
let currentProject = null;

function addProject(title, description) {
  const newProject = createProject(title, description);
  projects.push(newProject);
  saveProjects(projects);
}

function deleteProject(id) {
  const index = projects.findIndex(project => project.id === id);

  if (index !== -1) {
    projects.splice(index, 1);
  }

  saveProjects(projects);

}

function setCurrentProject(id) {
    currentProject = projects.find(project => project.id === id);
}

function getCurrentProject() {
    return currentProject;
}


// To Dos

const todos = loadTodos();
let currentTodo = null;

function addTodoToProject(title, description, dueDate, priority, status) {
    if (!currentProject) {
        console.log("No project selected");
        return;
    }
    const toDo1 = createTodo(title, description, dueDate, priority, status);
    currentProject.todos.push(toDo1);
    saveProjects(projects);

}

function deleteTodo(id) {
    if (!currentProject) return;
    const index = currentProject.todos.findIndex(toDo => toDo.id === id);

    if (index !== -1) {
        currentProject.todos.splice(index, 1);
    }
    saveProjects(projects);
}

function toggleTodo(id) {
    if (!currentProject) return;

    const todo = currentProject.todos.find(todo => todo.id === id);

    if (!todo) return;

    todo.status =
        todo.status === "complete"
            ? "incomplete"
            : "complete";

    saveProjects(projects);
}

function setCurrentTodo(id) {

    if (!id) {
        currentTodo = null;
        return;
    }

    if (!currentProject) return;

    currentTodo = currentProject.todos.find(
        todo => todo.id === id
    );
}

function getCurrentTodo() {
    return currentTodo;
}

function updateTodo(
    title,
    description,
    dueDate,
    priority
) {

    if (!currentTodo) return;

    currentTodo.title = title;
    currentTodo.description = description;
    currentTodo.dueDate = dueDate;
    currentTodo.priority = priority;

    saveProjects(projects);

}

export { 
  projects,
  addProject,
  deleteProject,
  setCurrentProject,
  getCurrentProject,
  setCurrentTodo,
  getCurrentTodo,
  addTodoToProject,
  deleteTodo,
  updateTodo,
  toggleTodo
};