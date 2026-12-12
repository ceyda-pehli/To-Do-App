import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import ThemeToggle from "../components/ThemeToggle";
import TodoForm from "../components/TodoForm";
import TodoItem from "../components/TodoItem";
import { useTodos } from "../hooks/useTodos";
import { FILTERS, SORTS, getVisibleTodos, todayString } from "../utils/todos";

export default function TodoPage() {
  const { todos, addTodo, toggleTodo, updateTodo, deleteTodo, clearDone } = useTodos();
  const [filter, setFilter] = useState("All");
  const [sortBy, setSortBy] = useState(null); // null = order added, or "Date" / "Importance"
  const [editingId, setEditingId] = useState(null);

  const visible = useMemo(
    () => getVisibleTodos(todos, filter, sortBy),
    [todos, filter, sortBy]
  );

  const remaining = useMemo(
    () => todos.filter((todo) => !todo.done).length,
    [todos]
  );
  const doneCount = todos.length - remaining;
  const today = todayString();

  const handleDelete = (id) => {
    if (editingId === id) setEditingId(null);
    deleteTodo(id);
  };

  const handleClearDone = () => {
    setEditingId(null);
    clearDone();
  };

  return (
    <div className="min-h-screen bg-stone-100 px-4 py-10 text-stone-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      <main className="mx-auto max-w-xl">
        <div className="flex items-center justify-between gap-4">
          <Link
            to="/"
            className="rounded text-sm text-stone-600 underline-offset-2 hover:text-orange-700 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 dark:text-slate-400 dark:hover:text-sky-400 dark:focus-visible:ring-sky-400"
          >
            Back to start
          </Link>
          <ThemeToggle />
        </div>

        <h1 className="mt-3 text-3xl font-semibold tracking-tight">To-do list</h1>
        <p className="mt-1 text-sm text-stone-600 dark:text-slate-400">
          {todos.length === 0
            ? "Nothing here yet."
            : remaining === 0
            ? "Everything is done."
            : `${remaining} ${remaining === 1 ? "task" : "tasks"} left`}
        </p>

        <TodoForm onAdd={addTodo} />

        <div className="mt-6 flex flex-wrap items-center justify-between gap-2">
          <div
            className="flex gap-1 rounded-lg bg-stone-200 p-1 dark:bg-slate-800"
            role="group"
            aria-label="Filter tasks"
          >
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
                className={`cursor-pointer rounded-md px-3 py-1 text-sm font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 dark:focus-visible:ring-sky-400 ${
                  filter === f
                    ? "bg-white text-stone-900 shadow-sm dark:bg-slate-700 dark:text-slate-100"
                    : "text-stone-600 hover:text-stone-900 dark:text-slate-400 dark:hover:text-slate-100"
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <div
            className="flex gap-1 rounded-lg bg-stone-200 p-1 dark:bg-slate-800"
            role="group"
            aria-label="Sort by"
          >
            {SORTS.map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={sortBy === option}
                onClick={() => setSortBy((prev) => (prev === option ? null : option))}
                className={`cursor-pointer rounded-md px-3 py-1 text-sm font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 dark:focus-visible:ring-sky-400 ${
                  sortBy === option
                    ? "bg-white text-stone-900 shadow-sm dark:bg-slate-700 dark:text-slate-100"
                    : "text-stone-600 hover:text-stone-900 dark:text-slate-400 dark:hover:text-slate-100"
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        <ul className="mt-3 divide-y divide-stone-200 overflow-hidden rounded-xl border border-stone-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
          {visible.length === 0 && (
            <li className="px-4 py-8 text-center text-sm text-stone-500 dark:text-slate-400">
              {todos.length === 0
                ? "Add your first task above."
                : `No ${filter.toLowerCase()} tasks.`}
            </li>
          )}

          {visible.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              today={today}
              isEditing={editingId === todo.id}
              onToggle={toggleTodo}
              onStartEdit={setEditingId}
              onSaveEdit={updateTodo}
              onCancelEdit={() => setEditingId(null)}
              onDelete={handleDelete}
            />
          ))}
        </ul>

        <div className="mt-3 flex items-center justify-between gap-3">
          <p className="text-xs text-stone-500 dark:text-slate-400">
            Click a task to mark it done. Use Edit to change it.
          </p>
          {doneCount > 0 && (
            <button
              type="button"
              onClick={handleClearDone}
              className="shrink-0 cursor-pointer rounded text-sm text-stone-600 underline-offset-2 hover:text-red-700 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600 dark:text-slate-400 dark:hover:text-red-400 dark:focus-visible:ring-red-400"
            >
              Clear done ({doneCount})
            </button>
          )}
        </div>
      </main>
    </div>
  );
}
