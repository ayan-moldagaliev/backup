import type { FC } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Pages from 'constants/pages';

type BreadcrumbsProps = {};
const Breadcrumbs: FC<BreadcrumbsProps> = () => {
  const location = useLocation();
  const pathParts = location.pathname.split('/').filter(Boolean);

  const crumbs = pathParts.map((part, index) => {
    const fullPath = `/${pathParts.slice(0, index + 1).join('/')}`;

    const pageEntry = Object.values(Pages).find((p) => p.path === fullPath);

    if (pageEntry) {
      return { title: pageEntry.content.props.title || '', path: pageEntry.path };
    }

    const parentPage = Object.values(Pages)
      .find((p) => p.routes?.some((r) => fullPath.match(new RegExp(`^${p.path}/${r.param.replace(':', '[^/]+')}$`))));

    if (parentPage) {
      const route = parentPage.routes?.find(
        (r) => fullPath.match(new RegExp(`^${parentPage.path}/${r.param.replace(':', '[^/]+')}$`)),
      );

      if (route) {
        return { title: route.title, path: fullPath };
      }
    }

    return null;
  }).filter(Boolean) as { title: string; path: string }[];

  return (
    <nav>
      <Link to="/">Главная</Link>
      {crumbs.map((crumb, index) => {
        const isLast = index === crumbs.length - 1;

        return (
          <span key={crumb.path}>
            {' › '}
            {isLast ? <span>{crumb.title}</span> : <Link to={crumb.path}>{crumb.title}</Link>}
          </span>
        );
      })}
    </nav>
  );
};

export default Breadcrumbs;
