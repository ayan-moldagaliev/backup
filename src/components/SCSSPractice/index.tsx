import { useEffect, useState } from 'react';

const SCSSPractice = () => {
  const [theme, setTheme] = useState('light');

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  useEffect(() => {
    document.body.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <div className="app">
      <div className="grid">
        <div className="col-1" />
        <div className="col-2" />
        <div className="col-3" />
        <div className="col-4" />
        <div className="col-5" />
        <div className="col-6" />
        <div className="col-7" />
        <div className="col-8" />
        <div className="col-9" />
        <div className="col-10" />
        <div className="col-11" />
        <div className="col-12" />
      </div>

      <div className="card">
        <h3 className="title">My title</h3>
        <p className="description">Lorem ipsum dolor sit reiciendis repudiandae veritatis voluptates voluptatibus voluptatum?</p>
        <button className="card-btn">Buy</button>
      </div>

      <label className="switch" htmlFor="toggle-theme">
        <input checked={theme === 'dark'} id="toggle-theme" onChange={toggleTheme} type="checkbox" />
        <span className="slider" />
      </label>

      {/* Task 26. */}
      {/* Task 27. */}
      {/* Task 28. */}
      {/* Task 29. */}
      {/* Task 30. */}
    </div>
  );
};

export default SCSSPractice;
