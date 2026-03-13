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
│   │   ├── TaskContext.tsx    # React Context + reducer for state
│   │   └── TaskContext.test.ts # Reducer unit tests
│   ├── hooks/
│   │   └── useLocalStorage.ts # Hook to sync state with localStorage
│   ├── test/
│   │   └── setup.ts           # Test setup (jsdom environment)
│   ├── types/
│   │   └── index.ts           # Shared TypeScript interfaces
│   ├── App.tsx                # Root layout
│   ├── App.test.tsx           # App component tests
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

- [x] Initialize Vite + React + TypeScript project
- [x] Install and configure Tailwind CSS
- [x] Set up project structure (folders and placeholder files)

### Phase 2 - Data Layer

- [x] Define TypeScript types (`Task`, `FilterStatus`)
- [x] Implement `useLocalStorage` hook
- [x] Build `TaskContext` with reducer (add, toggle, edit, delete actions)

### Phase 3 - UI Components

- [x] Build `AddTask` component (input + submit button)
- [x] Build `TaskItem` component (checkbox, label, edit/delete buttons)
- [x] Build `TaskList` component (maps over filtered tasks)
- [x] Build `FilterBar` component (All / Active / Completed)

### Phase 4 - Integration & Styling

- [x] Wire components together in `App.tsx`
- [x] Apply Tailwind styling for a clean, modern look
- [x] Add responsive layout (mobile-friendly)
- [x] Add transitions and micro-interactions

### Phase 5 - Polish & Testing

- [x] Handle edge cases (empty states, long text, duplicates)
- [x] Add keyboard accessibility (Enter to submit, focus management)
- [x] Write unit tests for the reducer and components
- [x] Final review and cleanup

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

## Phase 6 - Figma Integration & Deployment

- [x] Set up Figma MCP server (see `docs/figma-setup.md`)
- [x] Push running app to Figma using `generate_figma_design` tool
- [x] Pull design changes from Figma using `get_design_context` tool
- [x] Update AddTask button color to match Figma design (`#62748e`)
- [x] Publish repository to GitHub (`kgtdbx/todo-app`)

## Getting Started

```bash
npm install
npm run dev
```
