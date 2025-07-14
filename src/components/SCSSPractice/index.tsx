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
        <h2 className="title">My title</h2>
        <p className="description">Lorem ipsum dolor sit reiciendis repudiandae veritatis voluptates voluptatibus voluptatum?</p>
        <button className="card-btn">Buy</button>
      </div>

      <label className="switch" htmlFor="toggle-theme">
        <input checked={theme === 'dark'} id="toggle-theme" onChange={toggleTheme} type="checkbox" />
        <span className="slider" />
      </label>

      <p className="text">Lorem ipsum dolor sit amet, consectetur adipisicing  derit sed tempore vitae?</p>

      <div className="bg-1">BG1</div>
      <div className="bg-2">BG2</div>
      <div className="bg-3">BG3</div>
      <div className="bg-4">BG4</div>
      <div className="bg-5">BG5</div>

      <p className="text-primary">Lorem ipsum dolor sit amet, consectetur adipisicing  derit sed tempore vitae?</p>
      <p className="text-danger">Lorem ipsum dolor sit amet, consectetur adipisicing  derit sed tempore vitae?</p>
      <p className="text-success">Lorem ipsum dolor sit amet, consectetur adipisicing  derit sed tempore vitae?</p>

      <ul>
        <li>
          Первый уровень
          <ul>
            <li>
              Второй уровень
              <ul>
                <li>Третий уровень</li>
              </ul>
            </li>
          </ul>
        </li>
      </ul>

      <div className="getCols=">
        <div className="cols-1">col-1</div>
        <div className="cols-2">
          <div className="cols-1">col-2</div>
          <div className="cols-1">col-2</div>
        </div>
        <div className="cols-3">
          <div className="cols-1">col-3</div>
          <div className="cols-1">col-3</div>
          <div className="cols-1">col-3</div>
        </div>
        <div className="cols-4">
          <div className="cols-1">col-4</div>
          <div className="cols-1">col-4</div>
          <div className="cols-1">col-4</div>
          <div className="cols-1">col-4</div>
        </div>
      </div>
    </div>
  );
};

export default SCSSPractice;
