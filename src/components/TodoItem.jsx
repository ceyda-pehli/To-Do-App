import { useState } from "react";
import { DEFAULT_PRIORITY, isOverdue } from "../utils/todos";
import DueDateLabel from "./DueDateLabel";
import PriorityDot from "./PriorityDot";
import PriorityPicker from "./PriorityPicker";

const DATE_INPUT_CLASS =
  "rounded-lg border border-stone-300 bg-white px-2 py-1.5 text-stone-900 outline-none focus:border-orange-600 focus:ring-2 focus:ring-orange-600/30 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-sky-400 dark:focus:ring-sky-400/30";

function TodoEditForm({ todo, onSave, onCancel }) {
  const [text, setText] = useState(todo.text);
  const [date, setDate] = useState(todo.date || "");
  const [priority, setPriority] = useState(todo.priority || DEFAULT_PRIORITY);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSave(todo.id, { text, date, priority })) {
      onCancel();
    }
  };

  return (
    <li className="bg-stone-50 px-4 py-3 dark:bg-slate-800/60">
      <form
        onSubmit={handleSubmit}
        onKeyDown={(e) => e.key === "Escape" && onCancel()}
        className="space-y-3"
      >
        <input
          autoFocus
          value={text}
          onChange={(e) => setText(e.target.value)}
          aria-label="Edit task"
          className="w-full rounded-lg border border-orange-600 bg-white px-3 py-2 text-stone-900 outline-none focus:ring-2 focus:ring-orange-600/30 dark:border-sky-400 dark:bg-slate-900 dark:text-slate-100 dark:focus:ring-sky-400/30"
        />
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <label className="flex items-center gap-2 text-sm text-stone-600 dark:text-slate-400">
            Due date
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className={DATE_INPUT_CLASS}
            />
          </label>
          <PriorityPicker value={priority} onChange={setPriority} />
        </div>
        <div className="flex gap-2">
          <button
            type="submit"
            disabled={!text.trim()}
            className="cursor-pointer rounded-lg bg-orange-600 px-4 py-1.5 text-sm font-medium text-white transition hover:bg-orange-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 focus-visible:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400 dark:focus-visible:ring-sky-400"
          >
            Save changes
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="cursor-pointer rounded-lg px-4 py-1.5 text-sm text-stone-600 hover:bg-stone-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 focus-visible:ring-offset-1 dark:text-slate-300 dark:hover:bg-slate-700 dark:focus-visible:ring-sky-400"
          >
            Cancel
          </button>
        </div>
      </form>
    </li>
  );
}

export default function TodoItem({
  todo,
  today,
  isEditing,
  onToggle,
  onStartEdit,
  onSaveEdit,
  onCancelEdit,
  onDelete,
}) {
  if (isEditing) {
    return (
      <TodoEditForm
        todo={todo}
        onSave={onSaveEdit}
        onCancel={onCancelEdit}
      />
    );
  }

  const overdue = isOverdue(todo, today);

  return (
    <li className="group flex items-center gap-3 px-4 py-3">
      <PriorityDot priority={todo.priority} muted={todo.done} />

      <button
        type="button"
        onClick={() => onToggle(todo.id)}
        aria-pressed={todo.done}
        title={todo.done ? "Mark as not done" : "Mark as done"}
        className="min-w-0 flex-1 cursor-pointer rounded text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 focus-visible:ring-offset-2 dark:focus-visible:ring-sky-400 dark:focus-visible:ring-offset-slate-900"
      >
        <span
          className={`block break-words ${
            todo.done
              ? "text-stone-400 line-through dark:text-slate-500"
              : "text-stone-900 dark:text-slate-100"
          }`}
        >
          {todo.text}
        </span>
        <DueDateLabel date={todo.date} overdue={overdue} />
      </button>

      <div className="flex gap-3 text-sm opacity-100 sm:opacity-0 sm:transition sm:group-hover:opacity-100 sm:group-focus-within:opacity-100">
        <button
          type="button"
          onClick={() => onStartEdit(todo.id)}
          aria-label={`Edit "${todo.text}"`}
          className="cursor-pointer rounded text-stone-500 hover:text-orange-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 dark:text-slate-400 dark:hover:text-sky-400 dark:focus-visible:ring-sky-400"
        >
          Edit
        </button>
        <button
          type="button"
          onClick={() => onDelete(todo.id)}
          aria-label={`Delete "${todo.text}"`}
          className="cursor-pointer rounded text-stone-500 hover:text-red-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600 dark:text-slate-400 dark:hover:text-red-400 dark:focus-visible:ring-red-400"
        >
          Delete
        </button>
      </div>
    </li>
  );
}
