export function toUIDate(apiDate: string): string {
  if (!apiDate) {
    return '';
  }
  const [
    year,
    month,
    day,
  ] = apiDate.split('-');

  return `${day}-${month}-${year}`;
}
