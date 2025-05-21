// libraries
import type { FC } from 'react';
// types
import type { ButtonProps } from 'components/shared/Button/button.type';
// helpers
import { combineClasses } from 'helpers/combineClasses';

const Button: FC<ButtonProps> = ({
  children,
  variant = 'default',
  className = '',
  disabled = false,
  ...props
}) => {
  const buttonClass = combineClasses(
    'data-table__button',
    {
      primary: variant === 'primary',
      secondary: variant === 'secondary',
      disabled,
    },
    className,
  );

  return (
    <button className={buttonClass} disabled={disabled} {...props}>
      {children}
    </button>
  );
};

export default Button;
