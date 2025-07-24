import type { FC, ReactNode } from 'react';

interface LinkProps {
  list?: string;
  link?: string;
  children?: ReactNode;
  textContent?: string;
  href: string;
}

const LinkComponent: FC<LinkProps> = ({
  children,
  list,
  link,
  href,
  textContent,
}) => (
  <li className={list}>
    <a className={link} href={href}>
      {children}
      {textContent}
    </a>
  </li>
);

export default LinkComponent;
