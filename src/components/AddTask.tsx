import { FormEvent, useMemo, useState } from "react";
import { useTasks } from "../context/TaskContext";

export function AddTask() {
  const {
    state: { tasks },
    dispatch,
  } = useTasks();
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");

  const normalizedTasks = useMemo(
    () => new Set(tasks.map((task) => task.title.trim().toLowerCase())),
    [tasks],
  );

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedTitle = title.trim();

    if (!trimmedTitle) {
      setError("Enter a task title.");
      return;
    }

    if (normalizedTasks.has(trimmedTitle.toLowerCase())) {
      setError("That task already exists.");
      return;
    }

    dispatch({ type: "add", payload: { title: trimmedTitle } });
    setTitle("");
    setError("");
  }

  return (
    <form className="space-y-2" onSubmit={handleSubmit}>
      <div className="flex flex-col gap-3 sm:flex-row">
        <label className="sr-only" htmlFor="task-title">
          Enter a new task
        </label>
        <input
          id="task-title"
          className="min-w-0 flex-1 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-100"
          maxLength={120}
          placeholder="Enter a new task..."
          value={title}
          onChange={(event) => {
            setTitle(event.target.value);
            if (error) {
              setError("");
            }
          }}
        />
        <button
          className="rounded-2xl bg-[#62748e] px-5 py-3 font-medium text-white transition hover:bg-[#566678] focus:outline-none focus:ring-4 focus:ring-slate-200"
          type="submit"
        >
          Add
        </button>
      </div>
      {error ? (
        <p className="text-sm text-rose-600" role="alert">
          {error}
        </p>
      ) : (
        <p className="text-sm text-slate-500">Press Enter to quickly add a task.</p>
      )}
    </form>
  );
}
