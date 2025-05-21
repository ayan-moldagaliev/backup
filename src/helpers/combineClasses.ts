export const combineClasses = (
  baseClass: string,
  modifiers: Record<string, boolean | string> = {},
  additionalClasses: string = '',
): string => {
  const activeModifiers = Object.entries(modifiers)
    .filter(([, isActive]) => isActive)
    .map(([modifier]) => `${baseClass}--${modifier}`)
    .join(' ');

  return `${baseClass} ${activeModifiers} ${additionalClasses}`.trim().replace(/\s+/g, ' ');
};
