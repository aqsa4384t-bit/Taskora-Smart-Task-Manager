let draggedTask = null;

// Setup Drag and Drop
export function setupDragAndDrop(taskList, onReorder) {

    taskList.addEventListener("dragstart", function (event) {

        const taskCard = event.target.closest(".task-card");

        if (!taskCard) return;

        draggedTask = taskCard;

        taskCard.classList.add("dragging");

        event.dataTransfer.effectAllowed = "move";

    });

    taskList.addEventListener("dragend", function () {

        if (draggedTask) {
            draggedTask.classList.remove("dragging");
        }

        draggedTask = null;

    });

    taskList.addEventListener("dragover", function (event) {

        event.preventDefault();

        const afterElement = getDragAfterElement(
            taskList,
            event.clientY
        );

        const dragging = document.querySelector(".dragging");

        if (!dragging) return;

        if (afterElement == null) {
            taskList.appendChild(dragging);
        } else {
            taskList.insertBefore(dragging, afterElement);
        }

    });

    taskList.addEventListener("drop", function (event) {

        event.preventDefault();

        const taskIds = [...taskList.querySelectorAll(".task-card")]
            .map(card => card.dataset.id);

        onReorder(taskIds);

    });

}


// Find position where task should be dropped
function getDragAfterElement(container, y) {

    const elements = [
        ...container.querySelectorAll(".task-card:not(.dragging)")
    ];

    return elements.reduce((closest, child) => {

        const box = child.getBoundingClientRect();

        const offset = y - box.top - box.height / 2;

        if (offset < 0 && offset > closest.offset) {

            return {
                offset: offset,
                element: child
            };

        }

        return closest;

    }, {
        offset: Number.NEGATIVE_INFINITY,
        element: null

    }).element;

}