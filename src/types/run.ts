export type RunStatus = 'queued' | 'running' | 'succeeded' | 'failed';

export type RunSort = 'newest' | 'oldest' | 'longest' | 'shortest';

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
  repository?: string;
  simulateError?: boolean;
};

export const STATUS_LABELS: Record<RunStatus, string> = {
  queued: 'Ожидает запуска',
  running: 'Выполняется',
  succeeded: 'Успешно завершён',
  failed: 'Завершён с ошибкой',
};

export type Theme = 'dark' | 'light';
