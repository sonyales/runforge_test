import { describe, expect, it } from 'vitest';
import { formatDuration } from './formatDuration';

describe('formatDuration', () => {
  it('formats seconds, minutes and hours', () => {
    expect(formatDuration(42)).toBe('42с');
    expect(formatDuration(125)).toBe('2м 5с');
    expect(formatDuration(3661)).toBe('1ч 1м 1с');
  });

  it('handles missing or invalid duration', () => {
    expect(formatDuration()).toBe('—');
    expect(formatDuration(-1)).toBe('—');
  });
});
