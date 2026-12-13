
export function searchTasks(tasks, searchTerm) {
    const term = searchTerm.toLowerCase().trim();

    if (!term) {
        return tasks;
    }

    return tasks.filter(task =>
        task.title.toLowerCase().includes(term) ||
        task.description.toLowerCase().includes(term)
    );
}


export function debounce(callback, delay = 300) {
    let timeoutId;

    return (...args) => {
        clearTimeout(timeoutId);

        timeoutId = setTimeout(() => {
            callback(...args);
        }, delay);
    };
}


export function highlightText(text, searchTerm) {
    if (!searchTerm.trim()) {
        return escapeHTML(text);
    }

    const safeText = escapeHTML(text);
    const safeTerm = escapeHTML(searchTerm.trim());

    const regex = new RegExp(
        `(${safeTerm.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`,
        "gi"
    );

    return safeText.replace(
        regex,
        '<mark class="search-highlight">$1</mark>'
    );
}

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