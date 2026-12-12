import { formatDate } from "../utils/todos";

export default function DueDateLabel({ date, overdue = false }) {
  if (!date) return null;

  return (
    <span
      className={`mt-0.5 block text-xs ${
        overdue
          ? "font-medium text-red-700 dark:text-red-400"
          : "text-stone-500 dark:text-slate-400"
      }`}
    >
      {overdue ? "Overdue: " : "Due "}
      {formatDate(date)}
    </span>
  );
}
