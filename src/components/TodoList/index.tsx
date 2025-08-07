import {
  type FC, useCallback, useEffect, useRef, useState,
} from 'react';
import TodoItem from 'components/TodoItem';
import type { Todo } from 'constants/todo';

interface Props {
  todos: Todo[];
  onDelete: (id: number) => void;
  onCompleted: (id: number) => void;
  onEdit: (todo: Todo) => void;
}

const TodoList: FC<Props> = ({
  todos,
  onDelete,
  onCompleted,
  onEdit,
}) => {
  const [expandedTodos, setExpandedTodos] = useState<Set<number>>(new Set());
  const [overflowingTodos, setOverflowingTodos] = useState<Set<number>>(new Set());
  const preRefs = useRef<Map<number, HTMLPreElement>>(new Map());

  const toggleExpanded = (id: number) => {
    setExpandedTodos((prev) => {
      const newSet = new Set(prev);

      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }

      return newSet;
    });
  };

  const isOverflowing = useCallback(
    (preElement: HTMLPreElement, id: number) => !expandedTodos.has(id) && preElement.scrollHeight > preElement.clientHeight,
    [expandedTodos],
  );

  const checkOverflow = useCallback(() => {
    const newOverflowing = new Set<number>();

    preRefs.current.forEach((preElement, id) => {
      if (isOverflowing(preElement, id) || overflowingTodos.has(id)) {
        newOverflowing.add(id);
      }
    });

    if (
      newOverflowing.size !== overflowingTodos.size
            || [...newOverflowing].some((id) => !overflowingTodos.has(id))
            || [...overflowingTodos].some((id) => !newOverflowing.has(id))
    ) {
      setOverflowingTodos(newOverflowing);
    }
  }, [isOverflowing, overflowingTodos]);

  useEffect(() => {
    checkOverflow();
    window.addEventListener('resize', checkOverflow);

    return () => window.removeEventListener('resize', checkOverflow);
  }, [
    todos,
    expandedTodos,
    checkOverflow,
  ]);

  const registerPreRef = (id: number, el: HTMLPreElement | null) => {
    if (el) {
      preRefs.current.set(id, el);
    } else {
      preRefs.current.delete(id);
    }
  };

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          actions={{
            toggleExpand: toggleExpanded,
            delete: onDelete,
            complete: onCompleted,
            edit: onEdit,
            registerPreRef,
          }}
          data={{
            todo,
            expanded: expandedTodos.has(todo.id),
            overflowing: overflowingTodos.has(todo.id),
          }}
        />
      ))}
    </ul>
  );
};

export default TodoList;
