import type { Todo } from '../api/todo-api';

interface Props {
  todos: Todo[];
}

export function TodoList({ todos }: Props) {
  if (todos.length === 0) {
    return <p>No todos yet. Add one above!</p>;
  }

  return (
    <ul>
      {todos.map((todo) => (
        <li key={todo.id} data-testid="todo-item">
          {todo.title}
        </li>
      ))}
    </ul>
  );
}
