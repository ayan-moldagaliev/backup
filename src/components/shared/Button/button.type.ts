import type { ButtonHTMLAttributes } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'default';

export type ButtonProps = {
  variant?: ButtonVariant;
  onClick?: () => void;
} & ButtonHTMLAttributes<HTMLButtonElement>;
