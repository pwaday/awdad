import { format, formatDistanceToNowStrict, isYesterday, isToday } from 'date-fns';

export function formatDate(date: Date): string {
  return format(date, 'MMM d, yyyy');
}

export function formatTime(date: Date): string {
  return format(date, 'h:mm a');
}

export function formatDateTime(date: Date): string {
  return format(date, 'MMM d, h:mm a');
}

export function formatRelativeTime(date: Date): string {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffSec = Math.floor(diffMs / 1000);
  const diffMin = Math.floor(diffSec / 60);
  const diffHr = Math.floor(diffMin / 60);

  if (diffSec < 60) {
    return 'Just now';
  }
  if (diffMin < 60) {
    return `${diffMin} min ago`;
  }
  if (diffHr < 24 && isToday(date)) {
    return `${diffHr} hour${diffHr === 1 ? '' : 's'} ago`;
  }
  if (isYesterday(date)) {
    return 'Yesterday';
  }

  const diffDays = Math.floor(diffHr / 24);
  if (diffDays < 7) {
    return `${diffDays} day${diffDays === 1 ? '' : 's'} ago`;
  }

  return formatDistanceToNowStrict(date, { addSuffix: true });
}

export function formatMoisture(value: number): string {
  return `${Math.round(value)}%`;
}

export function formatPH(value: number): string {
  return value.toFixed(1);
}

export function formatWaterQuality(value: number): string {
  return `${Math.round(value)}/100`;
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}
