// libraries
import type { SelectHTMLAttributes } from 'react';

export type SelectFieldProps = {
  label: string;
  options: { value: string; label: string; }[];
  multiple?: boolean;
} & SelectHTMLAttributes<HTMLSelectElement>;
