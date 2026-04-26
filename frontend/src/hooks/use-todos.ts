import { useEffect, useState } from 'react';
import { createTodo, fetchTodos, type Todo } from '../api/todo-api';

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>([]);

  useEffect(() => {
    fetchTodos().then(setTodos).catch(console.error);
  }, []);

  async function addTodo(title: string): Promise<void> {
    const created = await createTodo(title);
    setTodos((prev) => [...prev, created]);
  }

  return { todos, addTodo };
}
