import { cn, formatDateRange, formatDuration } from './utils';

describe('utility helpers', () => {
  it('concatenates class names', () => {
    expect(cn('px-2', false && 'hidden', 'py-4')).toEqual('px-2 py-4');
  });

  it('formats durations', () => {
    expect(formatDuration(135)).toBe('2h 15m');
  });

  it('formats date ranges on the same day', () => {
    const range = formatDateRange('2024-02-10T09:00:00.000Z', '2024-02-10T10:00:00.000Z');
    expect(range).toContain('Feb');
  });
});
