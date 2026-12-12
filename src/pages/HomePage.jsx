import { Link } from "react-router-dom";
import DueDateLabel from "../components/DueDateLabel";
import PriorityDot from "../components/PriorityDot";
import ThemeToggle from "../components/ThemeToggle";
import { useTodos } from "../hooks/useTodos";
import { isOverdue, todayString } from "../utils/todos";

const MAX_TASKS = 5;

export default function HomePage() {
  const { todos } = useTodos({ persist: false });
  const current = todos.filter((todo) => !todo.done);
  const shown = current.slice(0, MAX_TASKS);
  const today = todayString();

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center bg-stone-100 px-4 py-12 text-center transition-colors dark:bg-slate-950">
      <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>

      <h1 className="text-5xl font-semibold tracking-tight text-stone-900 sm:text-6xl dark:text-slate-100">
        My to-do list
      </h1>
      <Link
        to="/todos"
        className="mt-8 rounded-lg bg-orange-600 px-8 py-3 text-lg font-medium text-white transition hover:bg-orange-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 focus-visible:ring-offset-2 focus-visible:ring-offset-stone-100 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400 dark:focus-visible:ring-sky-400 dark:focus-visible:ring-offset-slate-950"
      >
        Open my list
      </Link>

      <section className="mt-10 w-full max-w-md text-left" aria-label="Current tasks">
        <h2 className="mb-2 text-sm font-medium text-stone-600 dark:text-slate-400">
          {current.length > 0
            ? `Current tasks (${current.length})`
            : "Current tasks"}
        </h2>

        <ul className="divide-y divide-stone-200 overflow-hidden rounded-xl border border-stone-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
          {current.length === 0 && (
            <li className="px-4 py-6 text-center text-sm text-stone-500 dark:text-slate-400">
              {todos.length === 0
                ? "No tasks yet. Open your list to add one."
                : "Everything is done."}
            </li>
          )}

          {shown.map((todo) => (
            <li key={todo.id} className="flex items-center gap-3 px-4 py-3">
              <PriorityDot priority={todo.priority} />
              <div className="min-w-0 flex-1">
                <span className="block break-words text-stone-900 dark:text-slate-100">
                  {todo.text}
                </span>
                <DueDateLabel date={todo.date} overdue={isOverdue(todo, today)} />
              </div>
            </li>
          ))}
        </ul>

        {current.length > MAX_TASKS && (
          <p className="mt-2 text-center text-xs text-stone-500 dark:text-slate-400">
            <Link
              to="/todos"
              className="rounded underline-offset-2 hover:text-orange-700 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 dark:hover:text-sky-400 dark:focus-visible:ring-sky-400"
            >
              Click here to see more
            </Link>
          </p>
        )}
      </section>
    </div>
  );
}
