export function formatDuration(seconds?: number): string {
  if (seconds === undefined || !Number.isFinite(seconds) || seconds < 0) {
    return '—';
  }

  const totalSeconds = Math.floor(seconds);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const remainingSeconds = totalSeconds % 60;

  if (hours > 0) {
    return `${hours}ч ${minutes}м ${remainingSeconds}с`;
  }

  if (minutes > 0) {
    return `${minutes}м ${remainingSeconds}с`;
  }

  return `${remainingSeconds}с`;
}
