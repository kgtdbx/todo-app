import { useMemo } from "react";
import { AddTask } from "./components/AddTask";
import { FilterBar } from "./components/FilterBar";
import { TaskList } from "./components/TaskList";
import { TaskProvider, useTasks } from "./context/TaskContext";

function TaskDashboard() {
  const {
    state: { tasks, filter },
  } = useTasks();

  const visibleTasks = useMemo(() => {
    switch (filter) {
      case "active":
        return tasks.filter((task) => !task.completed);
      case "completed":
        return tasks.filter((task) => task.completed);
      default:
        return tasks;
    }
  }, [filter, tasks]);

  const itemsLeft = tasks.filter((task) => !task.completed).length;

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(14,165,233,0.15),_transparent_35%),linear-gradient(180deg,_#f8fafc_0%,_#e2e8f0_100%)] px-4 py-10 text-slate-900">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-6">
        <header className="space-y-3 text-center">
          <p className="inline-flex items-center rounded-full bg-white/70 px-4 py-1 text-sm font-medium text-sky-700 shadow-sm backdrop-blur">
            Stay organized
          </p>
          <div className="space-y-2">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">My To-Do List</h1>
            <p className="mx-auto max-w-xl text-sm leading-6 text-slate-600 sm:text-base">
              Capture quick tasks, keep progress visible, and pick up exactly where you left off.
            </p>
          </div>
        </header>

        <section className="rounded-[2rem] border border-white/60 bg-white/90 p-5 shadow-soft backdrop-blur sm:p-8">
          <div className="space-y-6">
            <AddTask />
            <TaskList tasks={visibleTasks} />
            <FilterBar itemsLeft={itemsLeft} />
          </div>
        </section>
      </div>
    </main>
  );
}

function App() {
  return (
    <TaskProvider>
      <TaskDashboard />
    </TaskProvider>
  );
}

export default App;
