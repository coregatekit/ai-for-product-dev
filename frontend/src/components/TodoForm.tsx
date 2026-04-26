import { useState, type FormEvent } from 'react';

interface Props {
  onAdd: (title: string) => Promise<void>;
}

export function TodoForm({ onAdd }: Props) {
  const [title, setTitle] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;
    await onAdd(trimmed);
    setTitle('');
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        data-testid="todo-input"
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="What needs to be done?"
        aria-label="New todo title"
      />
      <button data-testid="add-todo-button" type="submit">
        Add
      </button>
    </form>
  );
}
