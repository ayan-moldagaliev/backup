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
      <div className="text-block">
        <div>
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Dicta dolor eum molestias repudiandae! A autem
          commodi cum, distinctio eligendi, eos fugit iste minima modi, nam nesciunt perspiciatis quam reiciendis
          similique?
        </div>
        <div>
          Aliquid amet aspernatur commodi consectetur distinctio dolorem dolores ducimus eaque esse exercitationem
          expedita iure laborum nemo nihil, odit officiis pariatur, quae quas sed sunt suscipit tempora voluptatum.
          Assumenda, pariatur, quae.
        </div>
        <div>
          Ab adipisci animi autem distinctio eius eligendi exercitationem hic, modi odit perspiciatis praesentium
          quis totam vel velit vitae. Animi delectus dolores eos eveniet ipsam qui quia, sequi soluta tempora
          voluptate.
        </div>
        <div>
          Ducimus eaque eum explicabo, iure laborum praesentium sapiente sint voluptates! Atque culpa dignissimos
          laborum molestiae molestias rem, suscipit vero! Ad dolore eos laboriosam magnam modi quibusdam quo totam
          unde voluptatum?
        </div>
        <div>
          Ab ad animi corporis distinctio doloremque doloribus ducimus et fuga impedit magnam minus modi nam odio,
          optio quidem reiciendis sunt suscipit tempora tenetur voluptates. Deleniti ea ipsam officia totam
          voluptatem?
        </div>
        <div>
          Illum ipsum numquam sed suscipit. Ab cumque cupiditate et fuga perferendis voluptatibus. Alias dolore,
          doloremque ea eveniet itaque labore libero magnam mollitia recusandae repellat rerum totam! Aliquam
          dolorem expedita quia.
        </div>
        <div>
          Ab accusantium autem exercitationem id minima quae quidem voluptate. Animi culpa ex necessitatibus neque
          provident quaerat quas quibusdam quis sequi suscipit tenetur, totam vel voluptatibus! Magnam nostrum
          numquam rem veritatis.
        </div>
        <div>
          A nam quidem rerum similique tempore! Consectetur doloribus, earum est ex id molestias tempore tenetur
          voluptates? Corporis fugiat magnam quas quis repellat? Corporis cum doloremque eaque expedita quod
          tempore, tenetur.
        </div>
        <div>
          Cupiditate debitis dignissimos dolor doloribus est illum impedit laborum libero, magnam minima neque nisi
          non officiis pariatur perspiciatis possimus quas quibusdam repellendus sapiente sit temporibus veniam
          veritatis vitae! Officia, quia.
        </div>
        <div>
          Adipisci aliquid aperiam at cumque dolorum eligendi eos eum fuga incidunt ipsa nobis, quidem quos totam,
          ut vel! Architecto beatae consequatur cumque laborum libero maiores praesentium quod sapiente tempore
          voluptatum!
        </div>
      </div>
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
