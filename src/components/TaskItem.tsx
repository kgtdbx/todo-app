import { KeyboardEvent, useEffect, useRef, useState } from "react";
import { useTasks } from "../context/TaskContext";
import type { Task } from "../types";

interface TaskItemProps {
  task: Task;
}

export function TaskItem({ task }: TaskItemProps) {
  const { dispatch } = useTasks();
  const [isEditing, setIsEditing] = useState(false);
  const [draftTitle, setDraftTitle] = useState(task.title);
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const editButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (isEditing) {
      inputRef.current?.focus();
      inputRef.current?.select();
    }
  }, [isEditing]);

  useEffect(() => {
    setDraftTitle(task.title);
  }, [task.title]);

  function stopEditing() {
    setIsEditing(false);
    setError("");
    setDraftTitle(task.title);
    editButtonRef.current?.focus();
  }

  function saveEdit() {
    const trimmedTitle = draftTitle.trim();
    if (!trimmedTitle) {
      setError("Task title cannot be empty.");
      return;
    }

    dispatch({ type: "edit", payload: { id: task.id, title: trimmedTitle } });
    setIsEditing(false);
    setError("");
  }

  function handleEditKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter") {
      event.preventDefault();
      saveEdit();
    }

    if (event.key === "Escape") {
      event.preventDefault();
      stopEditing();
    }
  }

  function handleDelete() {
    if (window.confirm(`Delete "${task.title}"?`)) {
      dispatch({ type: "delete", payload: { id: task.id } });
    }
  }

  return (
    <li className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start gap-3">
        <input
          aria-label={`Mark ${task.title} as ${task.completed ? "not completed" : "completed"}`}
          checked={task.completed}
          className="mt-1 h-5 w-5 rounded border-slate-300 text-sky-600 focus:ring-sky-500"
          type="checkbox"
          onChange={() => dispatch({ type: "toggle", payload: { id: task.id } })}
        />

        <div className="min-w-0 flex-1">
          {isEditing ? (
            <div className="space-y-2">
              <input
                ref={inputRef}
                className="w-full rounded-xl border border-sky-200 px-3 py-2 outline-none focus:border-sky-400 focus:ring-4 focus:ring-sky-100"
                value={draftTitle}
                onChange={(event) => {
                  setDraftTitle(event.target.value);
                  if (error) {
                    setError("");
                  }
                }}
                onKeyDown={handleEditKeyDown}
              />
              {error ? (
                <p className="text-sm text-rose-600" role="alert">
                  {error}
                </p>
              ) : null}
              <div className="flex gap-2">
                <button
                  className="rounded-xl bg-sky-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-sky-700"
                  type="button"
                  onClick={saveEdit}
                >
                  Save
                </button>
                <button
                  className="rounded-xl border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
                  type="button"
                  onClick={stopEditing}
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-1">
              <p
                className={`break-words text-base font-medium ${
                  task.completed ? "text-slate-400 line-through" : "text-slate-800"
                }`}
              >
                {task.title}
              </p>
              <p className="text-xs text-slate-400">
                Updated {new Date(task.updatedAt).toLocaleString()}
              </p>
            </div>
          )}
        </div>

        {!isEditing ? (
          <div className="flex gap-2">
            <button
              ref={editButtonRef}
              aria-label={`Edit ${task.title}`}
              className="rounded-xl border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
              type="button"
              onClick={() => setIsEditing(true)}
            >
              Edit
            </button>
            <button
              aria-label={`Delete ${task.title}`}
              className="rounded-xl border border-rose-200 px-3 py-2 text-sm font-medium text-rose-600 transition hover:bg-rose-50"
              type="button"
              onClick={handleDelete}
            >
              Delete
            </button>
          </div>
        ) : null}
      </div>
    </li>
  );
}
