import type { Run, RunsQuery } from '../../types/run';

export interface RunsApi {
  getRuns(query?: RunsQuery): Promise<Run[]>;
  getRunById(id: string): Promise<Run>;
}