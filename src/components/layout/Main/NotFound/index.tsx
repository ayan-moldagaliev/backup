import type { FC } from 'react';
import { Link } from 'react-router-dom';

type NotFoundProps = {};
const NotFound: FC<NotFoundProps> = () => (
  <section className="section">
    <div className="container">
      <Link aria-label="Перейти на главную страницу" to="/">Главная</Link>
      <h2 className="heading">Страница не найдена или находится в разработке!</h2>
    </div>
  </section>
);

export default NotFound;
