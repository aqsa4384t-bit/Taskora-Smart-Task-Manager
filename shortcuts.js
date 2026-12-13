
export function setupKeyboardShortcuts({
    taskTitle,
    searchInput,
    taskForm,
    undoBtn,
    redoBtn
}) {

    document.addEventListener("keydown", function (event) {
if (!event.key) return;
        const isTyping = ["INPUT", "TEXTAREA", "SELECT"].includes(
            document.activeElement.tagName
        );

        // N = New Task
        if (
            event.key.toLowerCase() === "n" &&
            !isTyping
        ) {
            event.preventDefault();
            taskTitle.focus();
        }

        // / = Search Tasks
        if (
            event.key === "/" &&
            !isTyping
        ) {
            event.preventDefault();
            searchInput.focus();
        }

        // Escape = Clear Search
        if (event.key === "Escape") {
            searchInput.value = "";
            searchInput.dispatchEvent(new Event("input"));
            searchInput.blur();
        }

        // Ctrl + Z = Undo
        if (event.ctrlKey && event.key.toLowerCase() === "z" && !isTyping) {
            event.preventDefault();
            undoBtn.click();
        }

        // Ctrl + Y = Redo
        if (event.ctrlKey && event.key.toLowerCase() === "y" && !isTyping) {
            event.preventDefault();
            redoBtn.click();
        }

    });

}
