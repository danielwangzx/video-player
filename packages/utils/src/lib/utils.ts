import clsx, { type ClassValue } from 'clsx';
import { format, isSameDay } from 'date-fns';
import { twMerge } from 'tailwind-merge';

export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export const formatDuration = (minutes: number) => {
  if (!minutes) {
    return 'Self-paced';
  }

  const hours = Math.floor(minutes / 60);
  const remainder = minutes % 60;

  if (!hours) {
    return `${minutes}m`;
  }

  if (!remainder) {
    return `${hours}h`;
  }

  return `${hours}h ${remainder}m`;
};

export const toDisplayDate = (iso: string, pattern = 'EEE d MMM, h:mmaaa') =>
  format(new Date(iso), pattern);

export const formatDateRange = (startIso: string, endIso: string) => {
  const start = new Date(startIso);
  const end = new Date(endIso);

  if (isSameDay(start, end)) {
    return `${format(start, 'EEE d MMM')} · ${format(start, 'h:mma')} - ${format(end, 'h:mma')}`;
  }

  return `${format(start, 'EEE d MMM h:mma')} → ${format(end, 'EEE d MMM h:mma')}`;
};

export const isTeacher = (role?: string) => role === 'teacher';

export const groupBy = <TItem, TKey extends string | number>(
  collection: TItem[],
  selector: (item: TItem) => TKey,
) =>
  collection.reduce<Record<TKey, TItem[]>>((acc, item) => {
    const key = selector(item);
    acc[key] = acc[key] ? [...acc[key], item] : [item];
    return acc;
  }, {} as Record<TKey, TItem[]>);

export const sortByDate = <T extends { startsAt: string }>(collection: T[]) =>
  [...collection].sort(
    (a, b) => new Date(a.startsAt).getTime() - new Date(b.startsAt).getTime(),
  );
