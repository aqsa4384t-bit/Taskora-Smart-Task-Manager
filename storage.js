
const STORAGE_KEY = "taskora_tasks";
const CURRENT_VERSION = 2;

// Save tasks
export function saveTasks(tasks) {
    const data = {
        version: CURRENT_VERSION,
        tasks: tasks
    };

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(data)
    );
}

// Convert old task format to current format
function migrateTasks(tasks) {
    return tasks.map(task => ({
        ...task,
        description: task.description || "",
        priority: task.priority || "medium",
        dueDate: task.dueDate || "",
        completed: Boolean(task.completed),
        createdAt: task.createdAt || new Date().toISOString()
    }));
}

// Load tasks
export function loadTasks() {
    const savedData = localStorage.getItem(STORAGE_KEY);

    if (!savedData) {
        return [];
    }

    try {
        const data = JSON.parse(savedData);

        // Old array format
        if (Array.isArray(data)) {
            const migratedTasks = migrateTasks(data);
            saveTasks(migratedTasks);
            return migratedTasks;
        }

        // Version 1 to Version 2
        if (data.version === 1 && Array.isArray(data.tasks)) {
            const migratedTasks = migrateTasks(data.tasks);
            saveTasks(migratedTasks);
            return migratedTasks;
        }

        // Current version
        if (
            data.version === CURRENT_VERSION &&
            Array.isArray(data.tasks)
        ) {
            return data.tasks;
        }

        return [];

    } catch (error) {
        console.error("Unable to load tasks:", error);
        return [];
    }
}
