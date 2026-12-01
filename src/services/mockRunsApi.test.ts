import { describe, expect, it } from 'vitest';
import { mockRunsApi } from './mockRunsApi';

describe('mockRunsApi', () => {
  it('returns at least six runs covering all four statuses', async () => {
    const runs = await mockRunsApi.getRuns();
    expect(runs.length).toBeGreaterThanOrEqual(6);
    expect(new Set(runs.map((run) => run.status))).toEqual(
      new Set(['queued', 'running', 'succeeded', 'failed']),
    );
    expect(runs.every((run) => run.logs.length >= 2)).toBe(true);
  });

  it('filters by status and search together', async () => {
    const runs = await mockRunsApi.getRuns({
      status: 'running',
      search: 'frontend',
    });
    expect(runs.length).toBeGreaterThan(0);
    expect(runs.every((run) => run.status === 'running')).toBe(true);
    expect(
      runs.every(
        (run) =>
          run.name.toLowerCase().includes('frontend') ||
          run.repository.toLowerCase().includes('frontend'),
      ),
    ).toBe(true);
  });

  it('finds a run by id', async () => {
    const run = await mockRunsApi.getRunById('run-001');
    expect(run.name).toBe('Code Review Agent');
    expect(run.logs.length).toBeGreaterThan(0);
  });

  it('rejects an unknown run id', async () => {
    await expect(mockRunsApi.getRunById('missing')).rejects.toThrow(
      'was not found',
    );
  });
});
