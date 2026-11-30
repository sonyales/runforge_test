import { mockRuns } from '../../mocks/runs';
import type { Run } from '../../types/run';
import type { RunsApi } from './runsApi';

const delay = (ms: number) =>
  new Promise<void>((resolve) => setTimeout(resolve, ms));

export const mockRunsApi: RunsApi = {
  async getRuns(query = {}): Promise<Run[]> {
    await delay(700);

    let result = [...mockRuns];

    if (query.status && query.status !== 'all') {
      result = result.filter(
        (run) => run.status === query.status,
      );
    }

    if (query.search?.trim()) {
      const search = query.search.trim().toLowerCase();

      result = result.filter(
        (run) =>
          run.name.toLowerCase().includes(search) ||
          run.repository.toLowerCase().includes(search),
      );
    }

    return result;
  },

  async getRunById(id: string): Promise<Run> {
    await delay(400);

    const run = mockRuns.find((item) => item.id === id);

    if (!run) {
      throw new Error('Запуск не найден');
    }

    return run;
  },
};