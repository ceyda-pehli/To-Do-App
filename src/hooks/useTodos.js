import { useCallback, useEffect, useState } from "react";
import {
  DEFAULT_PRIORITY,
  STORAGE_KEY,
  createTodoId,
  loadTodos,
  saveTodos,
} from "../utils/todos";

export function useTodos({ persist = true } = {}) {
  const [todos, setTodos] = useState(loadTodos);

  useEffect(() => {
    if (persist) {
      saveTodos(todos);
    }
  }, [todos, persist]);

  // Keep tasks in sync if updated in another browser tab
  useEffect(() => {
    const handleStorage = (event) => {
      if (event.key === STORAGE_KEY || event.key === null) {
        setTodos(loadTodos());
      }
    };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  const addTodo = useCallback(({ text, date = "", priority = DEFAULT_PRIORITY }) => {
    const trimmed = text.trim();
    if (!trimmed) return false;

    const newTodo = {
      id: createTodoId(),
      text: trimmed,
      done: false,
      date,
      priority,
    };
    setTodos((prev) => [newTodo, ...prev]);
    return true;
  }, []);

  const toggleTodo = useCallback((id) => {
    setTodos((prev) =>
      prev.map((todo) => (todo.id === id ? { ...todo, done: !todo.done } : todo))
    );
  }, []);

  const updateTodo = useCallback((id, { text, date, priority }) => {
    const trimmed = text.trim();
    if (!trimmed) return false;

    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, text: trimmed, date, priority } : todo
      )
    );
    return true;
  }, []);

  const deleteTodo = useCallback((id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  }, []);

  const clearDone = useCallback(() => {
    setTodos((prev) => prev.filter((todo) => !todo.done));
  }, []);

  return {
    todos,
    addTodo,
    toggleTodo,
    updateTodo,
    deleteTodo,
    clearDone,
  };
}
