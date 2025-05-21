// libraries
import type { InputHTMLAttributes } from 'react';

export type InputFieldProps = {
  label: string;
  type?: string;
  className?: string;
} & InputHTMLAttributes<HTMLInputElement>;
