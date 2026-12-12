export const STORAGE_KEY = "todos";

export const FILTERS = ["All", "Active", "Done"];
export const SORTS = ["Date", "Importance"];
export const DEFAULT_PRIORITY = "yellow";

export const PRIORITIES = {
  red: { label: "High", dot: "bg-red-500", ring: "ring-red-500 dark:ring-red-400", rank: 0 },
  yellow: { label: "Medium", dot: "bg-yellow-400", ring: "ring-yellow-500 dark:ring-yellow-400", rank: 1 },
  green: { label: "Low", dot: "bg-green-500", ring: "ring-green-600 dark:ring-green-400", rank: 2 },
};

// Today as YYYY-MM-DD in local time (used to detect overdue tasks)
export function todayString(now = new Date()) {
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function formatDate(value) {
  if (!value) return "";
  const parsed = new Date(`${value}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return value;
  return parsed.toLocaleDateString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function isOverdue(todo, today = todayString()) {
  return Boolean(!todo.done && todo.date && todo.date < today);
}

export function createTodoId() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function loadTodos() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return [];
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item) => item && typeof item === "object" && typeof item.text === "string"
    );
  } catch {
    return [];
  }
}

export function saveTodos(todos) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

// Earliest due date first; tasks without a date go last
export function compareDate(a, b) {
  if (!a.date && !b.date) return 0;
  if (!a.date) return 1;
  if (!b.date) return -1;
  return a.date.localeCompare(b.date);
}

// High (red) first, then Medium, then Low; ties are ordered by due date
export function compareImportance(a, b) {
  const rankA = PRIORITIES[a.priority]?.rank ?? 3;
  const rankB = PRIORITIES[b.priority]?.rank ?? 3;
  return rankA - rankB || compareDate(a, b);
}

export function getVisibleTodos(todos, filter, sortBy) {
  const filtered = todos.filter((todo) =>
    filter === "Active" ? !todo.done : filter === "Done" ? todo.done : true
  );

  if (sortBy === "Date") return [...filtered].sort(compareDate);
  if (sortBy === "Importance") return [...filtered].sort(compareImportance);
  return filtered;
}
