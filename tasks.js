import { saveTasks, loadTasks } from "./storage.js";
let tasks = loadTasks();
export function getTasks() {
    return tasks;
}

export function addTask(taskData) {
    const newTask = {
        id: crypto.randomUUID(),
        title: taskData.title,
        description: taskData.description,
        priority: taskData.priority,
        dueDate: taskData.dueDate,
        completed: false,
        createdAt: new Date().toISOString()
    };

    tasks.push(newTask);
saveTasks(tasks);
    return newTask;
}

export function deleteTask(taskId) {
    tasks = tasks.filter(task => task.id !== taskId);
    saveTasks(tasks);
}

// Restore deleted task
export function restoreTask(task) {

    const alreadyExists = tasks.some(
        item => item.id === task.id
    );

    if (alreadyExists) return;

    tasks.push(task);

    saveTasks(tasks);
}

export function updateTask(taskId, updatedData) {
    tasks = tasks.map(task =>
        task.id === taskId
            ? { ...task, ...updatedData }
            : task
    );
    saveTasks(tasks);
}


// Reorder tasks

export function reorderTasks(taskIds) {

    const taskMap = new Map(
        tasks.map(task => [task.id, task])
    );

    const reorderedVisibleTasks = taskIds
        .map(id => taskMap.get(id))
        .filter(Boolean);

    const visibleIds = new Set(taskIds);
    let index = 0;

    tasks = tasks.map(task => {
        if (visibleIds.has(task.id)) {
            return reorderedVisibleTasks[index++];
        }

        return task;
    });

    saveTasks(tasks);
}