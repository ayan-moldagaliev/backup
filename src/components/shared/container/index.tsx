import React, { type FC } from 'react';

interface ChildrenProps {
  children?: React.ReactNode;
  className?: string;
}

const Container:FC<ChildrenProps> = ({ children, className = '' }) => (
  <div className={`container ${className}`}>
    {children}
  </div>
);

export default Container;
