export const formatNumber = (value: number | string): string => {
  // eslint-disable-next-line no-undefined
  if (value === '' || value === null || value === undefined) {
    return '';
  }

  return Number(String(value).replace(/\s+/g, '')).toLocaleString('ru-RU');
};

export const parseNumber = (value: string): number => Number(value.replace(/\s+/g, '')) || 0;
