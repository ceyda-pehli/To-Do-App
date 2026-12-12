# My To-Do List

A lightweight, client-side to-do list web application built with React, Vite, React Router, and Tailwind CSS. All tasks and preferences are stored locally in the browser (`localStorage`), with no backend required.

## What It Does

The app helps you track daily tasks across two pages:

- **Home (`/`)** — Displays a summary of your active (unfinished) tasks, previewing up to 5 items along with their priority indicators and due dates, plus a quick link to open the full list.
- **To-Do List (`/todos`)** — The main workspace for creating, organizing, editing, and completing tasks. Any unknown route redirects back to `/`.

## Features

- **Create & Edit Tasks**: Add tasks with an optional due date and an importance level (**High** / red, **Medium** / yellow, **Low** / green). Click **Edit** on any task to update its text, due date, or priority inline (press `Escape` to cancel).
- **Complete & Delete**: Click any task to toggle it between active and done, delete individual tasks, or use **Clear done** to remove all completed items at once.
- **Filtering**: Filter the list by **All**, **Active**, or **Done** tasks, with a live counter of remaining tasks.
- **Sorting**: Toggle sorting by **Date** (earliest due date first, undated tasks last) or **Importance** (High → Medium → Low, with ties broken by due date). Click the active sort option again to return to default insertion order.
- **Overdue Highlighting**: Incomplete tasks with a due date earlier than today are automatically flagged as overdue.
- **Light & Dark Mode**: Defaults to your system color preference, can be switched anytime via the theme toggle button, avoids theme flicker on page load, and persists in `localStorage`.
- **Cross-Tab Sync**: Changes to tasks or theme automatically sync across open tabs of the app using the browser's `storage` event.

## Tech Stack

- **React 19** & **React DOM**
- **React Router 7** (`react-router-dom`) for client-side routing
- **Tailwind CSS 4** (`@tailwindcss/vite`) for styling and dark mode
- **Vite 8** for development and production bundling
- **ESLint 10** for linting

## Project Structure

```text
├── index.html                 # Entry HTML + pre-render dark mode script
├── vite.config.js             # Vite + React + Tailwind plugin config
└── src/
    ├── main.jsx               # App bootstrap with BrowserRouter
    ├── App.jsx                # Route definitions (/, /todos, fallback)
    ├── index.css              # Tailwind CSS entry & dark variant config
    ├── pages/
    │   ├── HomePage.jsx       # Landing page with active task preview
    │   └── TodoPage.jsx       # Full task manager with filters and sorting
    ├── components/
    │   ├── TodoForm.jsx       # New task form (text, due date, priority)
    │   ├── TodoItem.jsx       # Task row with toggle, inline edit, and delete
    │   ├── PriorityPicker.jsx # High / Medium / Low selector
    │   ├── PriorityDot.jsx    # Color-coded priority indicator
    │   ├── DueDateLabel.jsx   # Formatted due date / overdue badge
    │   └── ThemeToggle.jsx    # Light / dark mode switch button
    ├── hooks/
    │   ├── useTodos.js        # Task CRUD state, localStorage persistence & tab sync
    │   └── useTheme.js        # Theme state, system preference & tab sync
    └── utils/
        └── todos.js           # Priority config, date formatting, overdue check, sorting & storage helpers
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+ recommended) and npm

### Installation & Running Locally

```bash
# Install dependencies
npm install

# Start the development server
npm run dev
```

### Available Scripts

| Command           | Description                              |
| ----------------- | ---------------------------------------- |
| `npm run dev`     | Start the Vite development server (HMR)  |
| `npm run build`   | Build the app for production (`dist/`)   |
| `npm run preview` | Preview the production build locally     |
| `npm run lint`    | Run ESLint across the project            |
