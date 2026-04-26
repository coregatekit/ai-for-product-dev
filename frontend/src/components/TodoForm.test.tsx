import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { TodoForm } from './TodoForm';

describe('TodoForm', () => {
  it('calls onAdd with the trimmed title when submitted', async () => {
    const onAdd = vi.fn().mockResolvedValue(undefined);
    render(<TodoForm onAdd={onAdd} />);

    fireEvent.change(screen.getByTestId('todo-input'), {
      target: { value: '  Buy milk  ' },
    });
    fireEvent.click(screen.getByTestId('add-todo-button'));

    await waitFor(() => expect(onAdd).toHaveBeenCalledWith('Buy milk'));
  });

  it('clears the input after a successful submission', async () => {
    const onAdd = vi.fn().mockResolvedValue(undefined);
    render(<TodoForm onAdd={onAdd} />);

    const input = screen.getByTestId('todo-input');
    fireEvent.change(input, { target: { value: 'Buy milk' } });
    fireEvent.click(screen.getByTestId('add-todo-button'));

    await waitFor(() => expect((input as HTMLInputElement).value).toBe(''));
  });

  it('does not call onAdd when the title is blank', async () => {
    const onAdd = vi.fn();
    render(<TodoForm onAdd={onAdd} />);

    fireEvent.change(screen.getByTestId('todo-input'), {
      target: { value: '   ' },
    });
    fireEvent.click(screen.getByTestId('add-todo-button'));

    expect(onAdd).not.toHaveBeenCalled();
  });
});
