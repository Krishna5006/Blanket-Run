// Formatting utilities

import { format, formatDistanceToNow } from 'date-fns';
import type { ItemType } from '@/types';

export function formatDate(dateString: string): string {
  return format(new Date(dateString), 'MMM d, yyyy');
}

export function formatDateTime(dateString: string): string {
  return format(new Date(dateString), 'MMM d, yyyy h:mm a');
}

export function formatRelativeTime(dateString: string): string {
  return formatDistanceToNow(new Date(dateString), { addSuffix: true });
}

export function formatItemType(type: ItemType): string {
  return type.charAt(0).toUpperCase() + type.slice(1);
}

export function formatItemTypeLabel(type: ItemType, quantity: number): string {
  const label = formatItemType(type);
  return quantity === 1 ? label.slice(0, -1) : label;
}

export function getItemTypeEmoji(type: ItemType): string {
  const emojis: Record<ItemType, string> = {
    jackets: '🧥',
    blankets: '🛏️',
    sweaters: '🧶',
    gloves: '🧤',
    scarves: '🧣',
    hats: '🎩',
    socks: '🧦',
  };
  return emojis[type] || '📦';
}

export function formatPhoneNumber(phone: string): string {
  // Simple US phone number formatting
  const cleaned = phone.replace(/\D/g, '');
  const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
  if (match) {
    return `(${match[1]}) ${match[2]}-${match[3]}`;
  }
  return phone;
}
