import { PRIORITIES } from "../utils/todos";

export default function PriorityPicker({ value, onChange }) {
  return (
    <div className="flex items-center gap-2" role="group" aria-label="Importance">
      <span className="text-sm text-stone-600 dark:text-slate-400">Importance</span>
      {Object.entries(PRIORITIES).map(([key, config]) => (
        <button
          key={key}
          type="button"
          onClick={() => onChange(key)}
          aria-pressed={value === key}
          className={`flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 text-sm transition focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 focus-visible:ring-offset-1 dark:focus-visible:ring-sky-400 ${
            value === key
              ? `bg-white ring-2 ${config.ring} font-medium text-stone-900 dark:bg-slate-800 dark:text-slate-100`
              : "bg-white ring-1 ring-stone-300 text-stone-600 hover:ring-stone-400 dark:bg-slate-900 dark:ring-slate-700 dark:text-slate-300 dark:hover:ring-slate-500"
          }`}
        >
          <span className={`h-3 w-3 rounded-full ${config.dot}`} aria-hidden="true" />
          {config.label}
        </button>
      ))}
    </div>
  );
}
