export function formatDate(value: string, locale = 'ru-RU'): string {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return 'Некорректная дата';
  }

  return new Intl.DateTimeFormat(locale, {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(date);
}
