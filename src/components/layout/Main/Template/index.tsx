import type { FC } from 'react';
import {
  NavLink,
  Outlet,
  useLocation,
  useMatch,
  useParams,
} from 'react-router-dom';
import Breadcrumbs from 'components/shared/Breadcrumbs';

interface SubRoute {
  title: string;
  param: string;
}

interface TemplateProps {
  title: string;
  routes?: SubRoute[];
  paramMap?: Record<string, string>;
}

const Template: FC<TemplateProps> = ({ title, routes, paramMap }) => {
  const location = useLocation();
  const params = useParams();
  const match = useMatch(`${location.pathname.split('/')[1] ? `/${location.pathname.split('/')[1]}` : ''}/*`);
  const basePath = match?.pathnameBase || location.pathname;
  const activeSub = routes?.find((r) => location.pathname.endsWith(r.param));

  const displayedParams = Object.entries(params).reduce((acc, [key, value]) => {
    const newKey = paramMap?.[key] || key;

    acc[newKey] = value;

    return acc;
  }, {} as Record<string, string | undefined>);

  return (
    <section className="section">
      <div className="container">
        <Breadcrumbs />
        <h2 className="heading">{title}</h2>

        <p>
          Path:
          {location.pathname}
        </p>

        {Object.keys(params).length > 0 && (
          <p>
            Params:
            {JSON.stringify(displayedParams)}
          </p>
        )}

        {routes && routes.length > 0 && (
        <nav>
          {routes.map((route) => (
            <NavLink
              key={route.param}
              style={{ marginRight: 10 }}
              to={`${basePath.replace(/\/$/, '')}/${route.param}`}
            >
              {route.title}
            </NavLink>
          ))}
        </nav>
        )}

        {activeSub && (
        <div>
          Вложенный маршрут:
          {' '}
          {activeSub.title}
        </div>
        )}

        <Outlet />
      </div>
    </section>
  );
};

export default Template;
