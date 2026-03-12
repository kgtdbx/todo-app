import { useTasks } from "../context/TaskContext";
import type { FilterStatus } from "../types";

const filters: Array<{ label: string; value: FilterStatus }> = [
  { label: "All", value: "all" },
  { label: "Active", value: "active" },
  { label: "Completed", value: "completed" },
];

interface FilterBarProps {
  itemsLeft: number;
}

export function FilterBar({ itemsLeft }: FilterBarProps) {
  const {
    state: { filter },
    dispatch,
  } = useTasks();

  return (
    <div className="flex flex-col gap-3 rounded-3xl border border-slate-200 bg-slate-50 p-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-wrap gap-2">
        {filters.map((item) => {
          const isActive = item.value === filter;

          return (
            <button
              key={item.value}
              aria-pressed={isActive}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                isActive
                  ? "bg-slate-900 text-white"
                  : "bg-white text-slate-600 hover:bg-slate-100"
              }`}
              type="button"
              onClick={() => dispatch({ type: "setFilter", payload: { filter: item.value } })}
            >
              {item.label}
            </button>
          );
        })}
      </div>
      <p className="text-sm text-slate-500">
        {itemsLeft} {itemsLeft === 1 ? "item" : "items"} left
      </p>
    </div>
  );
}
