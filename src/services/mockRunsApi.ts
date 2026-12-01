import { mockRuns } from '../data/mockRuns';
import type { Run } from '../types/run';
import type { RunsApi } from './runsApi';

const delay = (ms: number) =>
  new Promise<void>((resolve) => window.setTimeout(resolve, ms));

export const mockRunsApi: RunsApi = {
  
  async getRuns(query = {}): Promise<Run[]> {
    
    await delay(850);
    
    if (query.simulateError) throw new Error('Demo error: mock service unavailable.');
    
    const search = query.search?.trim().toLocaleLowerCase() ?? '';
    
    return mockRuns.filter((run) => {
      
      const matchesStatus =
        !query.status || query.status === 'all' || run.status === query.status;
      
        const matchesRepository =
        !query.repository ||
        query.repository === 'all' ||
        run.repository === query.repository;
      
        const matchesSearch =
        !search ||
        run.name.toLocaleLowerCase().includes(search) ||
        run.repository.toLocaleLowerCase().includes(search);
      
        return matchesStatus && matchesRepository && matchesSearch;
    });
  },

  async getRunById(id: string): Promise<Run> {
    
    await delay(500);
    
    const run = mockRuns.find((item) => item.id === id);
    
    if (!run) throw new Error('Run ' + id + ' was not found');
    
    return run;
  },
};
