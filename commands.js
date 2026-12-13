export class Command {
    execute() {
        throw new Error("Execute method must be implemented");
    }

    undo() {
        throw new Error("Undo method must be implemented");
    }
}


// Add Task Command

export class AddTaskCommand extends Command {
    constructor(addTask, deleteTask, restoreTask, taskData) {
        super();
        this.addTask = addTask;
        this.deleteTask = deleteTask;
        this.restoreTask = restoreTask;
        this.taskData = taskData;
        this.createdTask = null;
    }

    execute() {
        if (this.createdTask) {
            this.restoreTask(this.createdTask);
        } else {
            this.createdTask = this.addTask(this.taskData);
        }
    }

    undo() {
        if (this.createdTask) {
            this.deleteTask(this.createdTask.id);
        }
    }
}




// Delete Task Command
export class DeleteTaskCommand extends Command {

    constructor(deleteTask, restoreTask, task) {
        super();

        this.deleteTask = deleteTask;
        this.restoreTask = restoreTask;
        this.task = task;
    }

    execute() {
        this.deleteTask(this.task.id);
    }

    undo() {
        this.restoreTask(this.task);
    }
}


export class UpdateTaskCommand extends Command {
    constructor(updateTask, task, updatedData) {
        super();
        this.updateTask = updateTask;
        this.taskId = task.id;

        this.oldData = {
            title: task.title,
            description: task.description,
            priority: task.priority,
            dueDate: task.dueDate,
            completed: task.completed
        };

        this.newData = updatedData;
    }

    execute() {
        this.updateTask(this.taskId, this.newData);
    }

    undo() {
        this.updateTask(this.taskId, this.oldData);
    }
}
