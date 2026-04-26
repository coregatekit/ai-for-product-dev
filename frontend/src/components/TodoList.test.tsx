import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { TodoList } from './TodoList';
import type { Todo } from '../api/todo-api';

describe('TodoList', () => {
  it('renders a list item for each todo', () => {
    const todos: Todo[] = [
      { id: '1', title: 'Buy milk' },
      { id: '2', title: 'Walk the dog' },
    ];
    render(<TodoList todos={todos} />);

    const items = screen.getAllByTestId('todo-item');
    expect(items).toHaveLength(2);
    expect(items[0].textContent).toBe('Buy milk');
    expect(items[1].textContent).toBe('Walk the dog');
  });

  it('shows an empty-state message when there are no todos', () => {
    render(<TodoList todos={[]} />);

    expect(screen.queryByTestId('todo-item')).toBeNull();
    expect(screen.getByText(/no todos yet/i)).toBeTruthy();
  });
});
