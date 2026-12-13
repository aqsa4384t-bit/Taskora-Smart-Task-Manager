
export function filterTasks(tasks, filterValue) {

    if (filterValue === "pending") {
        return tasks.filter(task => !task.completed);
    }

    if (filterValue === "completed") {
        return tasks.filter(task => task.completed);
    }

    return tasks;
}

export function sortTasks(tasks, sortValue) {

    const sortedTasks = [...tasks];

    if (sortValue === "newest") {
        return sortedTasks.sort(
            (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
        );
    }

    if (sortValue === "oldest") {
        return sortedTasks.sort(
            (a, b) => new Date(a.createdAt) - new Date(b.createdAt)
        );
    }

    if (sortValue === "priority") {
        const priorityOrder = {
            high: 1,
            medium: 2,
            low: 3
        };

        return sortedTasks.sort(
            (a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]
        );
    }

    if (sortValue === "alphabetical") {
        return sortedTasks.sort(
            (a, b) => a.title.localeCompare(b.title)
        );
    }

    return sortedTasks;
}
