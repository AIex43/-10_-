
import { AbstractCommand } from './AbstractCommand';
import { TaskList } from '../models/TaskList';
import { Task } from '../models/Task';

export class UpdateTaskCommand extends AbstractCommand {
  private previousState?: Task;

  constructor(
    private taskList: TaskList,
    private taskId: string,
    private updates: Partial<Task>
  ) {
    super();
  }

  execute(): void {

    const existing = this.taskList.getAllTasks().find(t => t.id === this.taskId);
    if (!existing) return;
    this.previousState = { ...existing, tags: existing.tags && [...existing.tags] };

    this.taskList.updateTask(this.taskId, this.updates);
  }

  undo(): void {
    if (this.previousState) {

      const { id, createdAt, ...rest } = this.previousState;
      this.taskList.updateTask(this.taskId, rest);
    }
  }
}
