// libraries
import { type FC, useEffect, useState } from 'react';
// components
import ConfirmModal from 'components/ConfirmModal';
import CreateTodo from 'components/CreateTodo';
import TodoList from 'components/TodoList';
// constants
import type { Todo } from 'constants/todo';

const SECONDS_IN_MINUTE = 60;
const MILLISECONDS_IN_SECOND = 1000;

const TodoApp: FC = () => {
  const [createTodo, setCreateTodo] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);
  const [editTodo, setEditTodo] = useState<Todo | null>(null);
  const [todos, setTodos] = useState<Todo[]>([]);

  useEffect(() => {
    const savedTodos = localStorage.getItem('todos');

    if (savedTodos) {
      try {
        const parsedTodos: Todo[] = JSON.parse(savedTodos);

        setTodos(parsedTodos);
      } catch {
        console.error('Failed to parse todos from localStorage');
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const handleCreateTodo = (
    title: string,
    dueDate: string,
    description: string,
  ) => {
    const newTodo: Todo = {
      id: Date.now(),
      title,
      description,
      completed: false,
      dueDate,
    };

    setTodos((prev) => [...prev, newTodo]);
    setCreateTodo(false);
  };

  const handleDeleteTodo = (id: number) => {
    setConfirmDeleteId(id);
  };

  const confirmDelete = () => {
    if (confirmDeleteId !== null) {
      setTodos((prev) => prev.filter((todo) => todo.id !== confirmDeleteId));
      setConfirmDeleteId(null);
    }
  };

  const cancelDelete = () => {
    setConfirmDeleteId(null);
  };

  const handleCompleteTodo = (id: number) => {
    setTodos((prev) => prev.map((todo) => (todo.id === id ? { ...todo, completed: !todo.completed } : todo)));
  };

  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();

      setTodos((current) => {
        const filtered = current.filter((todo) => {
          if (!todo.dueDate) {
            return true;
          }

          const dueTime = new Date(todo.dueDate).getTime();

          return !Number.isNaN(dueTime) && dueTime > now;
        });

        if (filtered.length !== current.length) {
          localStorage.setItem('todos', JSON.stringify(filtered));
        }

        return filtered;
      });
    }, SECONDS_IN_MINUTE * MILLISECONDS_IN_SECOND);

    return () => clearInterval(interval);
  }, []);

  const handleFormCancel = () => {
    setCreateTodo(false);
    setEditTodo(null);
  };

  const handleFormSubmit = ({
    title,
    dueDate,
    description,
  }: {
    title: string;
    dueDate: string;
    description: string;
  }) => {
    if (editTodo) {
      setTodos((prev) => prev.map((todo) => (todo.id === editTodo.id
        ? {
          ...todo, title, description, dueDate,
        }
        : todo)));
      setEditTodo(null);
    } else {
      handleCreateTodo(title, dueDate, description);
    }
  };

  return (
    <div className="container">
      <button
        className="btn btn--confirm"
        data-testid="add-todo"
        disabled={createTodo || !!editTodo}
        onClick={() => setCreateTodo(true)}
      >
        Create Todo
      </button>

      {(createTodo || editTodo) && (
        <CreateTodo
          defaultDescription={editTodo?.description}
          defaultDueDate={editTodo?.dueDate}
          defaultTitle={editTodo?.title}
          onCancel={handleFormCancel}
          onCreate={handleFormSubmit}
        />
      )}

      <TodoList
        onCompleted={handleCompleteTodo}
        onDelete={handleDeleteTodo}
        onEdit={setEditTodo}
        todos={todos}
      />

      {confirmDeleteId !== null && (
        <ConfirmModal
          buttonTexts={['Cancel', 'Delete']}
          message="Are you sure you want to delete this task?"
          onCancel={cancelDelete}
          onConfirm={confirmDelete}
        />
      )}
    </div>
  );
};

export default TodoApp;
