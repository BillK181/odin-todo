import { 
    projects,
    getCurrentProject,
} from "./projectManager.js";


export function createProjectsTable() {

    const ProjectsContainer = document.getElementById("Projects");
    const ProjectActions = document.getElementById("ProjectActions");

    ProjectsContainer.innerHTML = "";


    for (const project of projects) {

        const card = document.createElement("div");
        card.classList.add("card");
        card.dataset.id = project.id;

        const info = document.createElement("p");

        info.textContent = 
        `${project.title}
        ${project.description}
        ${project.todos.length} todos`;


        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.dataset.id = project.id;
        deleteButton.classList.add("delete-project");


        card.appendChild(info);
        card.appendChild(deleteButton);

        ProjectsContainer.appendChild(card);
    }
}


export function createTodoTable() {

    const currentProject = getCurrentProject();

    if (!currentProject) return;


    const TodosContainer = document.getElementById("ToDos");

    TodosContainer.innerHTML = "";


    const sortedTodos = [...currentProject.todos].sort((a, b) => {
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;

        return new Date(a.dueDate) - new Date(b.dueDate);
    });

    for (const todo of sortedTodos) {

        const card = document.createElement("div");
        card.classList.add("todo-card", todo.priority, todo.status);
        card.dataset.id = todo.id;

        const status = document.createElement("span");
        status.textContent = todo.status;
        status.classList.add("status", todo.status);



        const info = document.createElement("p");

        info.textContent =
        `${todo.title}
        ${todo.description}
        ${todo.dueDate}`;


        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.dataset.id = todo.id;
        deleteButton.classList.add("delete-todo");


        const statusButton = document.createElement("button");
        statusButton.textContent =
            todo.status === "complete"
                ? "Mark Incomplete"
                : "Mark Complete";

        statusButton.classList.add("toggle-todo");
        statusButton.dataset.id = todo.id;


        card.appendChild(info);
        card.appendChild(status);
        card.appendChild(statusButton);
        card.appendChild(deleteButton);


        TodosContainer.appendChild(card);
    }
}