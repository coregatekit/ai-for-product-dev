export interface Todo {
  id: string;
  title: string;
}

export async function fetchTodos(): Promise<Todo[]> {
  const response = await fetch('/api/todos');
  if (!response.ok) {
    throw new Error(`Failed to fetch todos: ${response.status}`);
  }
  return response.json() as Promise<Todo[]>;
}

export async function createTodo(title: string): Promise<Todo> {
  const response = await fetch('/api/todos', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title }),
  });
  if (!response.ok) {
    throw new Error(`Failed to create todo: ${response.status}`);
  }
  return response.json() as Promise<Todo>;
}
