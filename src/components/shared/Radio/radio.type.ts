// libraries
import type { InputHTMLAttributes } from 'react';

type Option = {
  display: string;
  value: string;
};

export type RadioGroupProps = {
  label: string;
  options: Option[];
  name: string;
  className?: string;
} & Omit<InputHTMLAttributes<HTMLInputElement>, 'type'>;
