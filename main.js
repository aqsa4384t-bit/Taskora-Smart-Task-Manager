import { setupKeyboardShortcuts } from "./shortcuts.js";
import { setupDragAndDrop } from "./dragDrop.js";
import { updateURLState, getURLState } from "./urlstate.js";
import {
    AddTaskCommand,
    DeleteTaskCommand,
    UpdateTaskCommand
} from "./commands.js";

import {
    executeCommand,
    undo,
    redo
} from "./history.js";
import {

    searchTasks,
    debounce,
    highlightText
} from "./search.js";

import { filterTasks, sortTasks } from "./filters.js";
import {
    getTasks,
    addTask,
    deleteTask,
    updateTask,
    reorderTasks,
        restoreTask

} from "./tasks.js";


const taskForm = document.getElementById("taskForm");
const taskList = document.getElementById("taskList");
const filterSelect = document.getElementById("filterSelect");
const sortSelect = document.getElementById("sortSelect");
const searchInput = document.getElementById("searchInput");
const totalTasks = document.getElementById("totalTasks");
const pendingTasks = document.getElementById("pendingTasks");
const completedTasks = document.getElementById("completedTasks");

const taskTitle = document.getElementById("taskTitle");
const taskDescription = document.getElementById("taskDescription");
const taskPriority = document.getElementById("taskPriority");
const taskDate = document.getElementById("taskDate");
const undoBtn = document.getElementById("undoBtn");
const redoBtn = document.getElementById("redoBtn");
setupKeyboardShortcuts({
    taskTitle,
    searchInput,
    taskForm,
        undoBtn,
    redoBtn

});
let editingTaskId = null;



// Restore filter, sort and search from URL
const urlState = getURLState();

filterSelect.value = urlState.filter;
sortSelect.value = urlState.sort;
searchInput.value = urlState.search;


// ADD TASK
taskForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const taskData = {
        title: taskTitle.value.trim(),
        description: taskDescription.value.trim(),
        priority: taskPriority.value,
        dueDate: taskDate.value
    };

    if (!taskData.title) {
        alert("Please enter a task title.");
        return;
    }

    if (editingTaskId) {
const existingTask = getTasks().find(
    task => task.id === editingTaskId
);

const command = new UpdateTaskCommand(
    updateTask,
    existingTask,
    taskData
);

executeCommand(command);
        editingTaskId = null;

        taskForm.querySelector("button[type='submit']").textContent = "+ Add Task";

} else {
    const command = new AddTaskCommand(
        addTask,
        deleteTask,
        restoreTask,
        taskData
    );

    executeCommand(command);
}

    taskForm.reset();

    renderTasks();

});



function renderTasks() {

    // Update URL
    updateURLState(
        filterSelect.value,
        sortSelect.value,
        searchInput.value
    );

    const allTasks = getTasks();

    // Apply filter
    const filteredTasks = filterTasks(
        allTasks,
        filterSelect.value
    );

    // Apply search
    const searchedTasks = searchTasks(
        filteredTasks,
        searchInput.value
    );

    // Apply sorting
    const sortedTasks = sortTasks(
        searchedTasks,
        sortSelect.value
    );

    taskList.innerHTML = "";

    if (sortedTasks.length === 0) {
        taskList.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">✓</div>
                <h3>No tasks yet!</h3>
                <p>Create your first task to get started.</p>
            </div>
        `;
    }

    sortedTasks.forEach(task => {

        const taskCard = document.createElement("article");
        taskCard.className = "task-card";
taskCard.draggable = true;
        taskCard.innerHTML = `
            <div class="task-card-content">
                <div>
                    <h3 class="${task.completed ? "completed-title" : ""}">
                        ${highlightText(task.title, searchInput.value)}
                    </h3>

                    <p>${highlightText(task.description, searchInput.value)}</p>

                    <span class="priority ${task.priority}">
                        ${task.priority} priority
                    </span>

                    <span class="task-date">
                        ${task.dueDate || "No due date"}
                    </span>
                </div>

                <div class="task-actions">
                    <button class="complete-btn" data-action="complete">
                        ${task.completed ? "Undo" : "Complete"}
                    </button>

                    <button class="edit-btn" data-action="edit">Edit</button>
                    <button class="delete-btn" data-action="delete">Delete</button>
                </div>
            </div>
        `;

        taskCard.dataset.id = task.id;
        taskList.appendChild(taskCard);
    });

    updateStatistics(allTasks);
}


setupDragAndDrop(taskList, function (taskIds) {

    sortSelect.value = "manual";

    reorderTasks(taskIds);

    renderTasks();

});

// UPDATE STATISTICS
function updateStatistics(tasks) {

    totalTasks.textContent = tasks.length;

    pendingTasks.textContent =
        tasks.filter(task => !task.completed).length;

    completedTasks.textContent =
        tasks.filter(task => task.completed).length;

}


// SAFE HTML TEXT
function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, character => {

        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return entities[character];

    });

}


// TASK BUTTON ACTIONS
taskList.addEventListener("click", function (event) {

    const button = event.target.closest("button[data-action]");

    if (!button) return;

    const taskCard = button.closest(".task-card");

    if (!taskCard) return;

    const taskId = taskCard.dataset.id;

    const action = button.dataset.action;

    const task = getTasks().find(item => item.id === taskId);

    if (!task) return;


    if (action === "delete") {

        if (confirm("Are you sure you want to delete this task?")) {


const command = new DeleteTaskCommand(
    deleteTask,
    restoreTask,
    task
);

executeCommand(command);
renderTasks();
        }

    }


if (action === "complete") {

    const command = new UpdateTaskCommand(
        updateTask,
        task,
        {
            completed: !task.completed
        }
    );

    executeCommand(command);
    renderTasks();

}


    if (action === "edit") {

        taskTitle.value = task.title;
        taskDescription.value = task.description;
        taskPriority.value = task.priority;
        taskDate.value = task.dueDate;

        editingTaskId = taskId;

        taskForm.querySelector("button[type='submit']").textContent =
            "Save Changes";

        document.getElementById("task-form").scrollIntoView({
            behavior: "smooth"
        });

    }

});

filterSelect.addEventListener("change", renderTasks);
sortSelect.addEventListener("change", renderTasks);
searchInput.addEventListener("input", debounce(renderTasks, 300));

// INITIAL RENDER
renderTasks();

undoBtn.addEventListener("click", function () {
    undo();
    renderTasks();
});

redoBtn.addEventListener("click", function () {
    redo();
    renderTasks();
});
