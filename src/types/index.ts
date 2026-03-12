export interface Task {
  id: string;
  title: string;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
}

export type FilterStatus = "all" | "active" | "completed";

export interface TaskState {
  tasks: Task[];
  filter: FilterStatus;
}

export type TaskAction =
  | { type: "add"; payload: { title: string } }
  | { type: "toggle"; payload: { id: string } }
  | { type: "edit"; payload: { id: string; title: string } }
  | { type: "delete"; payload: { id: string } }
  | { type: "setFilter"; payload: { filter: FilterStatus } };
