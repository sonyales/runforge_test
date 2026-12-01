import { describe, expect, it } from 'vitest';
import { formatDate } from './formatDate';

describe('formatDate', () => {
  it('formats valid ISO dates', () => {
    expect(formatDate('2026-12-01T09:30:00Z')).not.toBe('Некорректная дата');
  });

  it('handles invalid dates', () => {
    expect(formatDate('not-a-date')).toBe('Некорректная дата');
  });
});
