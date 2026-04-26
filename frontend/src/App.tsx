import { useTodos } from './hooks/use-todos';
import { TodoForm } from './components/TodoForm';
import { TodoList } from './components/TodoList';
import './App.css';

function App() {
  const { todos, addTodo } = useTodos();

  return (
    <main>
      <h1>Todos</h1>
      <TodoForm onAdd={addTodo} />
      <TodoList todos={todos} />
    </main>
  );
}

export default App;

