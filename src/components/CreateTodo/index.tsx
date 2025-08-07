import {
  type ChangeEvent,
  type FC, type FormEvent, useCallback, useState,
} from 'react';
import CalendarIcon from 'assets/icons/calendar.png';

interface CreateTodoProps {
  onCancel: () => void;
  onCreate: (todo: {
    title: string;
    dueDate: string;
    description: string;
  }) => void;
  defaultTitle?: string;
  defaultDueDate?: string;
  defaultDescription?: string;
}

const CreateTodo: FC<CreateTodoProps> = ({
  onCancel,
  onCreate,
  defaultTitle = '',
  defaultDueDate = '',
  defaultDescription = '',
}) => {
  const getLocalDateTimeString = useCallback(() => {
    const now = new Date();
    // eslint-disable-next-line no-magic-numbers
    const offset = now.getTimezoneOffset() * 60000;
    const local = new Date(now.getTime() - offset);

    // eslint-disable-next-line no-magic-numbers
    return local.toISOString().slice(0, 16); // yyyy-MM-ddTHH:mm
  }, []);

  const [form, setForm] = useState({
    title: defaultTitle,
    dueDate: defaultDueDate,
    description: defaultDescription,
  });

  const handleChange = useCallback(
    (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { name, value } = e.target;

      setForm((prev) => ({ ...prev, [name]: value }));
    },
    [],
  );

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.title.trim()) {
      return;
    }

    onCreate({
      title: form.title.trim(),
      dueDate: form.dueDate,
      description: form.description.trim(),
    });

    if (!defaultTitle) {
      setForm({ title: '', dueDate: '', description: '' });
    }
  };

  return (
    <div className="modal-backdrop">
      <form className="form-create" onSubmit={handleSubmit}>
        <div>
          <input
            maxLength={50}
            name="title"
            onChange={handleChange}
            placeholder="Task ..."
            required
            type="text"
            value={form.title}
          />
          {form.dueDate && (
          <span className="datepicker-value">
            {new Date(form.dueDate).toLocaleString('en-GB', {
              day: '2-digit',
              month: 'short',
              year: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
            })}
          </span>
          )}
          <span className="datepicker-toggle">
            <span className="datepicker-toggle-button">
              <img alt="Calendar" src={CalendarIcon} />
            </span>
            <input
              className="datepicker-input"
              min={getLocalDateTimeString()}
              name="dueDate"
              onChange={handleChange}
              type="datetime-local"
              value={form.dueDate}
            />
          </span>
        </div>
        <div>
          <textarea
            name="description"
            onChange={handleChange}
            placeholder="Description..."
            value={form.description}
          />
        </div>
        <div>
          <button className="btn btn--confirm" type="submit">
            {defaultTitle === '' ? 'Create' : 'Edit'}
          </button>
          <button className="btn btn--cancel" onClick={onCancel} type="button">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateTodo;
