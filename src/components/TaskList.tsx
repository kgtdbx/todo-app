import { TaskItem } from "./TaskItem";
import type { Task } from "../types";

interface TaskListProps {
  tasks: Task[];
}

export function TaskList({ tasks }: TaskListProps) {
  if (!tasks.length) {
    return (
      <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 px-6 py-10 text-center">
        <h2 className="text-lg font-semibold text-slate-700">No tasks here yet</h2>
        <p className="mt-2 text-sm text-slate-500">
          Add your first task above or switch filters to view a different list.
        </p>
      </div>
    );
  }

  return (
    <ul className="space-y-3">
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </ul>
  );
}
