import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/** Merge tailwind classes, resolving conflicts correctly */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Format currency in DH (Moroccan dirham) */
export function formatDH(amount: number): string {
  return new Intl.NumberFormat('fr-MA', {
    maximumFractionDigits: 0,
  }).format(Math.round(amount)) + ' dh';
}

/** Format integer with thousands separator */
export function formatNumber(n: number): string {
  return new Intl.NumberFormat('fr-FR').format(Math.round(n));
}

/** Format a timestamp to relative time (e.g., "5 min ago") */
export function formatRelative(date: Date | string | number): string {
  const d = typeof date === 'object' ? date : new Date(date);
  const diff = Date.now() - d.getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  return d.toLocaleDateString();
}

/** Stable short hash for keys from an arbitrary string */
export function hashKey(input: string): string {
  let h = 0;
  for (let i = 0; i < input.length; i++) {
    h = ((h << 5) - h) + input.charCodeAt(i);
    h |= 0;
  }
  return Math.abs(h).toString(36);
}
