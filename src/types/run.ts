export type RunStatus =
  | 'queued'
  | 'running'
  | 'succeeded'
  | 'failed';

export type Run = {
  id: string;
  name: string;
  repository: string;
  branch: string;
  status: RunStatus;
  createdAt: string;
  durationSeconds?: number;
  logs: string[];
  result?: string;
};

export type RunsQuery = {
  status?: RunStatus | 'all';
  search?: string;
};