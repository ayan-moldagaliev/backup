import {
  type ChangeEvent,
  // useRef,
  type FC, type FormEvent, useState,
} from 'react';

type FormData = {
  email: string;
  password: string;
};

type FormErrors = Partial<FormData>;

const MIN_PASSWORD_LENGTH = 6;

const App: FC = () => {
  // fake change
  // // Форма с неконтролируемыми компонентами
  // const emailRef = useRef<HTMLInputElement>(null);
  // const passwordRef = useRef<HTMLInputElement>(null);
  //
  // const [errors, setErrors] = useState<FormErrors>({});
  //
  // const validate = () => {
  //   const newErrors = {} as FormErrors;
  //   const emailValue = emailRef.current?.value || '';
  //   const passwordValue = passwordRef.current?.value || '';
  //
  //   if (!emailValue) {
  //     newErrors.email = 'Email обязателен';
  //   }
  //
  //   if (emailValue && !(/\S+@\S+\.\S+/).test(emailValue)) {
  //     newErrors.email = 'Некорректный email';
  //   }
  //
  //   if (!passwordValue || passwordValue.length < MIN_PASSWORD_LENGTH) {
  //     newErrors.password = 'Пароль должен быть минимум 6 символов';
  //   }
  //
  //   setErrors(newErrors);
  //
  //   return Object.keys(newErrors).length === 0;
  // };
  //
  // const handleSubmit = (e: FormEvent) => {
  //   e.preventDefault();
  //
  //   if (!validate()) {
  //     return;
  //   }
  //
  //   alert(
  //     `Форма отправлена, login:${emailRef?.current?.value}; password: ${passwordRef?.current?.value}`,
  //   );
  // };
  //
  // const handleReset = () => {
  //   emailRef.current.value = '';
  //   passwordRef.current.value = '';
  //
  //   setErrors({});
  // };
  //
  // return (
  //   <form onSubmit={handleSubmit}>
  //     <div className="form-container">
  //       <div className="form-field">
  //         <label htmlFor="email">Email:</label>
  //         <input
  //           ref={emailRef}
  //           className="input"
  //           id="email"
  //           placeholder="Email"
  //           type="text"
  //         />
  //         {errors?.email && <p className="error-message">{errors.email}</p>}
  //       </div>
  //
  //       <div className="form-field">
  //         <label htmlFor="password">Password:</label>
  //         <input
  //           ref={passwordRef}
  //           className="input"
  //           id="password"
  //           placeholder="Password"
  //           type="password"
  //         />
  //         {errors?.password && (
  //           <p className="error-message">{errors.password}</p>
  //         )}
  //       </div>
  //
  //       <button className="button primary-button" type="submit">
  //         Войти
  //       </button>
  //       <button
  //         className="button secondary-button"
  //         onClick={handleReset}
  //         type="button"
  //       >
  //         Сброс
  //       </button>
  //     </div>
  //   </form>
  // );

  // Форма с контролируемыми компонентами

  const initialState = {
    email: '',
    password: '',
  };

  const [formData, setFormData] = useState<FormData>(initialState);

  const [errors, setErrors] = useState<FormErrors>({});

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    alert(
      `Форма отправлена, login:${formData.email}; password: ${formData.password}`,
    );
  };

  const handleReset = () => {
    setFormData({ email: '', password: '' });
    setErrors({});
  };

  const validate = () => {
    const newErrors = {} as FormErrors;

    if (!formData.email) {
      newErrors.email = 'Email обязателен';
    }

    if (formData.email && !(/\S+@\S+\.\S+/).test(formData.email)) {
      newErrors.email = 'Некорректный email';
    }

    if (!formData.password || formData.password.length < MIN_PASSWORD_LENGTH) {
      newErrors.password = 'Пароль должен быть минимум 6 символов';
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-container">
        <div className="form-field">
          <label htmlFor="email">Email:</label>
          <input
            className="input"
            id="email"
            name="email"
            onChange={handleChange}
            placeholder="Email"
            type="text"
            value={formData.email}
          />
          {errors?.email && <p className="error-message">{errors.email}</p>}
        </div>

        <div className="form-field">
          <label htmlFor="password">Password:</label>
          <input
            className="input"
            id="password"
            name="password"
            onChange={handleChange}
            placeholder="Password"
            type="password"
            value={formData.password}
          />
          {errors?.password && (
            <p className="error-message">{errors.password}</p>
          )}
        </div>

        <button className="button primary-button" type="submit">
          Войти
        </button>
        <button
          className="button secondary-button"
          onClick={handleReset}
          type="button"
        >
          Сброс
        </button>
      </div>
    </form>
  );
};

export default App;
