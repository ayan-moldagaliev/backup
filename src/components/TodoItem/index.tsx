import {
  type FC,
} from 'react';
import type { Todo } from 'constants/todo';

import classNames from 'classnames';

interface Props {
  data: {
    todo: Todo;
    expanded: boolean;
    overflowing: boolean;
  };
  actions: {
    toggleExpand: (id: number) => void;
    delete: (id: number) => void;
    complete: (id: number) => void;
    edit: (todo: Todo) => void;
    registerPreRef: (id: number, el: HTMLPreElement | null) => void;
  };
}

const TodoItem: FC<Props> = ({ data, actions }) => {
  const {
    todo, expanded, overflowing,
  } = data;

  const {
    toggleExpand, delete: deleteTodo, complete, edit, registerPreRef,
  } = actions;

  const formatDate = (dueDate?: string) => (dueDate ? `— ${new Date(dueDate).toLocaleString()}` : '');

  return (
    <li className={classNames({ completed: todo.completed })}>
      <div>
        <input
          checked={todo.completed}
          onChange={() => complete(todo.id)}
          type="checkbox"
        />
        <strong>{todo.title}</strong>
        {' '}
        {formatDate(todo.dueDate)}
      </div>

      {todo.description && (
        <div>
          <pre
            ref={(el) => registerPreRef(todo.id, el)}
            aria-expanded={expanded}
            className={classNames({ extended: expanded })}
          >
            {todo.description}
          </pre>
          {overflowing && (
          <button
            aria-label={expanded ? 'Collapse description' : 'Expand description'}
            className="btn--toggle"
            onClick={() => toggleExpand(todo.id)}
            type="button"
          >
            {expanded ? 'Show Less' : 'Show More'}
          </button>
          )}
        </div>
      )}

      <div>
        <button className="btn--edit" onClick={() => edit(todo)} type="button">
          Edit
        </button>
        <button className="btn--delete" onClick={() => deleteTodo(todo.id)} type="button">
          Delete
        </button>
      </div>
    </li>
  );
};

export default TodoItem;
