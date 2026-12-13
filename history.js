const MAX_HISTORY = 20;

const undoStack = [];
const redoStack = [];

// Save action in history
export function executeCommand(command) {
    command.execute();

    undoStack.push(command);

    if (undoStack.length > MAX_HISTORY) {
        undoStack.shift();
    }

    redoStack.length = 0;
}

// Undo last action
export function undo() {
    if (undoStack.length === 0) return false;

    const command = undoStack.pop();

    command.undo();

    redoStack.push(command);

    return true;
}

// Redo last undone action
export function redo() {
    if (redoStack.length === 0) return false;

    const command = redoStack.pop();

    command.execute();

    undoStack.push(command);

    return true;
}