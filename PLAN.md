# To-Do App - Project Plan

## Overview

A modern, responsive to-do list application that allows users to create, organize, and manage tasks efficiently.

## Tech Stack

| Layer      | Technology                  | Rationale                                      |
| ---------- | --------------------------- | ---------------------------------------------- |
| Frontend   | React 18 + TypeScript       | Type safety, component model, large ecosystem  |
| Styling    | Tailwind CSS                | Utility-first, fast iteration, responsive      |
| Build Tool | Vite                        | Fast dev server, optimized builds              |
| State      | React Context + `useReducer`| Lightweight, no extra dependencies             |
| Storage    | `localStorage`              | No backend needed for MVP, instant persistence |
| Testing    | Vitest + React Testing Lib  | Fast, Vite-native, industry standard           |

## Core Features (MVP)

1. **Create tasks** - Add new to-dos with a title
2. **Complete tasks** - Toggle tasks as done/undone
3. **Edit tasks** - Inline editing of task titles
4. **Delete tasks** - Remove tasks with confirmation
5. **Filter tasks** - View all, active, or completed tasks
6. **Persist data** - Save tasks to `localStorage` so they survive refresh
7. **Task count** - Show remaining active tasks

## Stretch Features (Post-MVP)

- Due dates and reminders
- Priority levels (low, medium, high)
- Categories / tags
- Drag-and-drop reordering
- Dark mode toggle
- Search / filter by keyword
- Export tasks as JSON or CSV

## Data Model

```typescript
interface Task {
  id: string;          // UUID
  title: string;
  completed: boolean;
  createdAt: string;   // ISO 8601
  updatedAt: string;   // ISO 8601
}

type FilterStatus = "all" | "active" | "completed";
```

## Project Structure

```
todo_app/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── AddTask.tsx        # Input form to create tasks
│   │   ├── TaskItem.tsx       # Single task row (toggle, edit, delete)
│   │   ├── TaskList.tsx       # Renders filtered list of TaskItems
│   │   └── FilterBar.tsx      # All / Active / Completed buttons
│   ├── context/
│   │   └── TaskContext.tsx    # React Context + reducer for state
│   ├── hooks/
│   │   └── useLocalStorage.ts # Hook to sync state with localStorage
│   ├── types/
│   │   └── index.ts           # Shared TypeScript interfaces
│   ├── App.tsx                # Root layout
│   ├── main.tsx               # Entry point
│   └── index.css              # Tailwind directives + global styles
├── index.html
├── package.json
├── tsconfig.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.ts
└── PLAN.md
```

## Implementation Phases

### Phase 1 - Project Setup

- [ ] Initialize Vite + React + TypeScript project
- [ ] Install and configure Tailwind CSS
- [ ] Set up project structure (folders and placeholder files)

### Phase 2 - Data Layer

- [ ] Define TypeScript types (`Task`, `FilterStatus`)
- [ ] Implement `useLocalStorage` hook
- [ ] Build `TaskContext` with reducer (add, toggle, edit, delete actions)

### Phase 3 - UI Components

- [ ] Build `AddTask` component (input + submit button)
- [ ] Build `TaskItem` component (checkbox, label, edit/delete buttons)
- [ ] Build `TaskList` component (maps over filtered tasks)
- [ ] Build `FilterBar` component (All / Active / Completed)

### Phase 4 - Integration & Styling

- [ ] Wire components together in `App.tsx`
- [ ] Apply Tailwind styling for a clean, modern look
- [ ] Add responsive layout (mobile-friendly)
- [ ] Add transitions and micro-interactions

### Phase 5 - Polish & Testing

- [ ] Handle edge cases (empty states, long text, duplicates)
- [ ] Add keyboard accessibility (Enter to submit, focus management)
- [ ] Write unit tests for the reducer and components
- [ ] Final review and cleanup

## UI Wireframe (Text)

```
┌─────────────────────────────────────┐
│          ✓  My To-Do List           │
├─────────────────────────────────────┤
│  [ Enter a new task...     ] [Add]  │
├─────────────────────────────────────┤
│  ○  Buy groceries            ✎  ✕  │
│  ●  Read a book (done)       ✎  ✕  │
│  ○  Walk the dog             ✎  ✕  │
├─────────────────────────────────────┤
│  [All]  [Active]  [Completed]       │
│  2 items left                       │
└─────────────────────────────────────┘
```

## Getting Started (after implementation)

```bash
npm install
npm run dev
```
