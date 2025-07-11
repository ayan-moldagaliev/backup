import SearchIcon from 'assets/icons/search.svg?react';

const CSSPractice = () => (
  <div>
    {/* Task 2. */}
    <div className="article">
      <p>
        Читайте подробнее в
        <a href="/#">этой статье</a>
        .
      </p>
    </div>

    <div className="footer">
      <p>
        Контактная информация
        <a href="/#">здесь</a>
        .
      </p>
    </div>

    {/* Task 3. */}
    <div className="cards">
      <div className="card">1</div>
      <div className="card">2</div>
      <div className="card">3</div>
    </div>

    {/* Task 4. */}
    <h2 className="title">Новости</h2>

    {/* Task 5. */}
    <form className="search-form">
      <SearchIcon className="search-icon" />
      <input placeholder="Поиск..." type="text" />
    </form>

    {/* Task 6. */}
    <div className="grid">
      <div className="item">1</div>
      <div className="item">2</div>
      <div className="item">3</div>
      <div className="item">4</div>
      <div className="item">5</div>
      <div className="item">6</div>
    </div>

    {/* Task 7. */}
    <label className="switch">
      <input type="checkbox" />
      <span className="slider" />
    </label>

    {/* Task 8. */}
    <div className="text-content">
      <p className="highlight">Выделенный текст</p>
      <p>Обычный текст</p>
    </div>

    {/* Task 9. */}
    <div className="box">
      Центрированный текст
    </div>

    {/* Task 10. */}
    <div className="product-card card-active">Товар 1</div>
    <div className="product-card card-disabled">Товар 2</div>

    {/* Task 11. */}
    <label className="checkbox">
      <input type="checkbox" />
      <span className="checkmark" />
      Принять условия
    </label>

    {/* Task 12. */}
    <section className="content">
      <h2 className="section-title">Раздел</h2>
      <div className="text-block">...</div>
    </section>

    {/* Task 13. */}
    <div className="scalable-product-card">
      <h3>Товар</h3>
      <p>Описание</p>
    </div>

    {/* Task 14. */}
    <nav className="menu">
      <a href="/#">Главная</a>
      <a href="/#">О нас</a>
      <a href="/#">Контакты</a>
    </nav>

    {/* Task 15. */}
    <div className="document">
      <p>Текст для печати</p>
    </div>

    {/* Task 16. */}
    <span className="visually-hidden">Подпись только для экранных читалок</span>

    {/* Task 17. */}
    <div className="media">
      <iframe src="..." title="iframe" />
    </div>

    {/* Task 18. */}
    <div className="fade-in">
      Скрытый элемент
    </div>

    {/* Task 19. */}
    <div className="text-row">
      <h2>Заголовок</h2>
      <p>Описание</p>
    </div>

    {/* Task 20. */}
    <button className="ripple-btn">Кликни меня</button>
  </div>
);

export default CSSPractice;
