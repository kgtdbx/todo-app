import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  type Dispatch,
  type PropsWithChildren,
} from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import type { Task, TaskAction, TaskState } from "../types";

const initialState: TaskState = {
  tasks: [],
  filter: "all",
};

const TaskContext = createContext<{
  state: TaskState;
  dispatch: Dispatch<TaskAction>;
} | null>(null);

function createTask(title: string): Task {
  const timestamp = new Date().toISOString();

  return {
    id: typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : `${Date.now()}`,
    title,
    completed: false,
    createdAt: timestamp,
    updatedAt: timestamp,
  };
}

export function taskReducer(state: TaskState, action: TaskAction): TaskState {
  switch (action.type) {
    case "add": {
      const title = action.payload.title.trim();
      if (!title) {
        return state;
      }

      return {
        ...state,
        tasks: [createTask(title), ...state.tasks],
      };
    }
    case "toggle":
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload.id
            ? {
                ...task,
                completed: !task.completed,
                updatedAt: new Date().toISOString(),
              }
            : task,
        ),
      };
    case "edit": {
      const title = action.payload.title.trim();
      if (!title) {
        return state;
      }

      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload.id
            ? {
                ...task,
                title,
                updatedAt: new Date().toISOString(),
              }
            : task,
        ),
      };
    }
    case "delete":
      return {
        ...state,
        tasks: state.tasks.filter((task) => task.id !== action.payload.id),
      };
    case "setFilter":
      return {
        ...state,
        filter: action.payload.filter,
      };
    default:
      return state;
  }
}

export function TaskProvider({ children }: PropsWithChildren) {
  const [persistedTasks, setPersistedTasks] = useLocalStorage<Task[]>("todo-app-tasks", []);
  const [state, dispatch] = useReducer(taskReducer, {
    ...initialState,
    tasks: persistedTasks,
  });

  useEffect(() => {
    setPersistedTasks(state.tasks);
  }, [setPersistedTasks, state.tasks]);

  const value = useMemo(() => ({ state, dispatch }), [state]);

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
}

export function useTasks() {
  const context = useContext(TaskContext);

  if (!context) {
    throw new Error("useTasks must be used within a TaskProvider");
  }

  return context;
}
