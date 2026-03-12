import { taskReducer } from "./TaskContext";
import type { TaskState } from "../types";

const baseState: TaskState = {
  filter: "all",
  tasks: [
    {
      id: "task-1",
      title: "Write tests",
      completed: false,
      createdAt: "2026-03-12T00:00:00.000Z",
      updatedAt: "2026-03-12T00:00:00.000Z",
    },
  ],
};

describe("taskReducer", () => {
  it("adds a trimmed task to the top of the list", () => {
    const state = taskReducer(baseState, { type: "add", payload: { title: "  Ship feature  " } });

    expect(state.tasks).toHaveLength(2);
    expect(state.tasks[0].title).toBe("Ship feature");
    expect(state.tasks[1].id).toBe("task-1");
  });

  it("toggles task completion", () => {
    const state = taskReducer(baseState, { type: "toggle", payload: { id: "task-1" } });

    expect(state.tasks[0].completed).toBe(true);
  });

  it("edits a task title", () => {
    const state = taskReducer(baseState, {
      type: "edit",
      payload: { id: "task-1", title: "Review PR" },
    });

    expect(state.tasks[0].title).toBe("Review PR");
  });

  it("deletes a task", () => {
    const state = taskReducer(baseState, { type: "delete", payload: { id: "task-1" } });

    expect(state.tasks).toEqual([]);
  });

  it("updates the active filter", () => {
    const state = taskReducer(baseState, {
      type: "setFilter",
      payload: { filter: "completed" },
    });

    expect(state.filter).toBe("completed");
  });
});
