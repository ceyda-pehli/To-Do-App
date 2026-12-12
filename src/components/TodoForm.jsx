import { useState } from "react";
import { DEFAULT_PRIORITY } from "../utils/todos";
import PriorityPicker from "./PriorityPicker";

const DATE_INPUT_CLASS =
  "rounded-lg border border-stone-300 bg-white px-2 py-1.5 text-stone-900 outline-none focus:border-orange-600 focus:ring-2 focus:ring-orange-600/30 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-sky-400 dark:focus:ring-sky-400/30";

export default function TodoForm({ onAdd }) {
  const [text, setText] = useState("");
  const [date, setDate] = useState("");
  const [priority, setPriority] = useState(DEFAULT_PRIORITY);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!onAdd({ text, date, priority })) return;
    setText("");
    setDate("");
    setPriority(DEFAULT_PRIORITY);
  };

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-3">
      <div className="flex gap-2">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="What needs to be done?"
          aria-label="New task"
          className="min-w-0 flex-1 rounded-lg border border-stone-300 bg-white px-4 py-2.5 text-stone-900 outline-none transition placeholder:text-stone-400 focus:border-orange-600 focus:ring-2 focus:ring-orange-600/30 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-sky-400 dark:focus:ring-sky-400/30"
        />
        <button
          type="submit"
          disabled={!text.trim()}
          className="cursor-pointer rounded-lg bg-orange-600 px-5 py-2.5 font-medium text-white transition hover:bg-orange-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 focus-visible:ring-offset-2 focus-visible:ring-offset-stone-100 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400 dark:focus-visible:ring-sky-400 dark:focus-visible:ring-offset-slate-950"
        >
          Add task
        </button>
      </div>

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
    </form>
  );
}
