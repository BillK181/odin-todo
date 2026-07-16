// events.js

import { createProjectsTable, createTodoTable } from "./ui.js";

import { 
    deleteProject,
    deleteTodo,
    setCurrentProject,
    getCurrentProject,
    setCurrentTodo,
    getCurrentTodo,
    addProject,
    addTodoToProject,
    updateTodo,
    toggleTodo
} from "./projectManager.js";


// =====================
// Projects
// =====================

// =====================
// Project Buttons
// =====================

const ProjectActions = document.getElementById("ProjectActions");
const ProjectsContainer = document.getElementById("Projects");


const ProjectForm = document.getElementById("ProjectForm");
const createProjectButton = document.getElementById("create-project");


// Show the project form
ProjectActions.addEventListener("click", (event) => {

    if (event.target.id !== "add-project") return;

    document.getElementById("add-project").hidden = true;

    document.getElementById("ProjectList").hidden = true;

    document.getElementById("back-projects").hidden = false;

    ProjectForm.hidden = false;

    
});


// Create a project
createProjectButton.addEventListener("click", () => {

    const titleInput = document.getElementById("projectTitle");
    const descriptionInput = document.getElementById("projectDescription");

    addProject(
        titleInput.value.trim(),
        descriptionInput.value.trim()
    );

    titleInput.value = "";
    descriptionInput.value = "";

    // Hide form
    ProjectForm.hidden = true;

    // Show project list again
    document.getElementById("ProjectList").hidden = false;

    // Show add button
    document.getElementById("add-project").hidden = false;

    document.getElementById("back-projects").hidden = true;

    // Refresh projects
    createProjectsTable();

});


// Delete and select projects
ProjectsContainer.addEventListener("click", (event) => {

    if (event.target.classList.contains("delete-project")) {

        const id = event.target.dataset.id;

        deleteProject(id);

        createProjectsTable();

        return;
    }

    // Select Project
    const card = event.target.closest(".card");

    if (!card) return;

    document.getElementById("add-project").hidden = false;

    setCurrentProject(card.dataset.id);

    const project = getCurrentProject();

    if (!project) return;

    document.getElementById("back-projects").hidden = false;

    // Hide project list
    document.getElementById("ProjectList").hidden = true;


    // Hide project creation form
    document.getElementById("ProjectForm").hidden = true;


    // Show todos
    document.getElementById("TodoSection").hidden = false;


    // Keep todo form hidden until Add Todo is clicked
    document.getElementById("TodoForm").hidden = true;

    document.getElementById("TodoFormTitle").textContent =
        `${project.title} - New Todo`;
    
    document.getElementById("TodoSectionTitle").textContent =
        `${project.title} - Todos`;

    document.getElementById("TodoSection").hidden = false;

    createTodoTable();

});

// Back button
const backButton = document.getElementById("back-projects");


backButton.addEventListener("click", () => {

    document.getElementById("ProjectForm").hidden = true;

    document.getElementById("ProjectList").hidden = false;

    document.getElementById("TodoSection").hidden = true;

    document.getElementById("TodoForm").hidden = true;

    document.getElementById("todoView").hidden = false;

    document.getElementById("ToDos").hidden = false;

    document.getElementById("TodoActions").hidden = false;

    document.getElementById("back-projects").hidden = true;

    document.getElementById("add-project").hidden = false;

    setCurrentTodo(null);

});


// =====================
// Todos
// =====================

const TodoActions = document.getElementById("TodoActions");
const TodosContainer = document.getElementById("ToDos");
const createTodoButton = document.getElementById("create-todo");
const backTodosButton = document.getElementById("back-todos");


// Add Todo button
createTodoButton.addEventListener("click", (event) => {

    if (event.target.id === "create-todo") {

        const titleInput = document.getElementById("todoTitle");
        const descriptionInput = document.getElementById("todoDescription");
        const dueDateInput = document.getElementById("dueDate");
        const priorityInput = document.getElementById("priority");


        if (getCurrentTodo()) {

            updateTodo(
                titleInput.value,
                descriptionInput.value,
                dueDateInput.value,
                priorityInput.value
            );

        } else {

            addTodoToProject(
                titleInput.value,
                descriptionInput.value,
                dueDateInput.value,
                priorityInput.value
            );

        }

        titleInput.value = "";
        descriptionInput.value = "";
        dueDateInput.value = "";
        priorityInput.value = "low";

        // Hide edit form
        document.getElementById("TodoForm").hidden = true;

        // Show todo list
        document.getElementById("todoView").hidden = false;

        // Hide back button
        document.getElementById("back-todos").hidden = true;

        // Reset selected todo
        setCurrentTodo(null);

        // Reset button text
        document.getElementById("create-todo").textContent = "Create Todo";

        // Refresh list
        createTodoTable();

        return;
    }

});


// Show todo form
TodoActions.addEventListener("click", (event) => {

    if (event.target.id === "add-todo") {

        setCurrentTodo(null);

        document.getElementById("todoTitle").value = "";
        document.getElementById("todoDescription").value = "";
        document.getElementById("dueDate").value = "";
        document.getElementById("priority").value = "low";

        document.getElementById("todoView").hidden = true;
        document.getElementById("TodoForm").hidden = false;

        document.getElementById("back-todos").hidden = false;

        document.getElementById("create-todo").textContent = "Create Todo";

    }

});

// Delete + Toggle Todo cards
TodosContainer.addEventListener("click", (event) => {


    // Delete Todo
    if (event.target.classList.contains("delete-todo")) {

        const id = event.target.dataset.id;

        deleteTodo(id);

        createTodoTable();
        document.getElementById("add-todo").hidden = false;

        return;
    }


    // Toggle Todo Complete
    if (event.target.classList.contains("toggle-todo")) {

        const id = event.target.dataset.id;

        const project = getCurrentProject();

        if (!project) return;

        const todo = project.todos.find(todo => todo.id === id);

        if (!todo) return;

        toggleTodo(id);

        createTodoTable();
        document.getElementById("add-todo").hidden = false;
        

        return;
    }

        // Select Todo
        const card = event.target.closest(".todo-card");

        if (!card) return;

        setCurrentTodo(card.dataset.id);

        const todo = getCurrentTodo();

        if (!todo) return;

        document.getElementById("todoTitle").value = todo.title;

        document.getElementById("todoDescription").value = todo.description;

        document.getElementById("dueDate").value = todo.dueDate;

        document.getElementById("priority").value = todo.priority;


        // Hide todo list
        document.getElementById("todoView").hidden = true;

        // Show edit form
        document.getElementById("TodoForm").hidden = false;

        // Show back button
        document.getElementById("back-todos").hidden = false;


        document.getElementById("create-todo").textContent = "Save Changes";

});


backTodosButton.addEventListener("click", () => {

    document.getElementById("TodoForm").hidden = true;

    document.getElementById("todoView").hidden = false;

    document.getElementById("back-todos").hidden = true;

    setCurrentTodo(null);

    document.getElementById("create-todo").textContent = "Create Todo";

});