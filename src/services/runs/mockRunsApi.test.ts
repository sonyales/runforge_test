import { describe, expect, it } from 'vitest';
import { mockRunsApi } from './mockRunsApi';

describe('Runs API', () => {
  it('filters runs by status', async () => {
    const runs = await mockRunsApi.getRuns({
      status: 'failed',
    });

    expect(runs.length).toBeGreaterThan(0);

    expect(
      runs.every((run) => run.status === 'failed'),
    ).toBe(true);
  });

  it('searches by name or repository', async () => {
    const runs = await mockRunsApi.getRuns({
      search: 'frontend',
    });

    expect(runs.length).toBeGreaterThan(0);

    expect(
      runs.every(
        (run) =>
          run.name.toLowerCase().includes('frontend') ||
          run.repository.toLowerCase().includes('frontend'),
      ),
    ).toBe(true);
  });

  it('returns run details by id', async () => {
    const run = await mockRunsApi.getRunById('run-001');

    expect(run.id).toBe('run-001');
    expect(run.name).toBe('Production deployment');
    expect(run.logs.length).toBeGreaterThan(0);
  });
});