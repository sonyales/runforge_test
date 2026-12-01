import { useCallback, useEffect, useRef, useState } from 'react';
import { runsApi } from '../services';
import type { Run, RunStatus } from '../types/run';

type RunsState = {
  runs: Run[];
  loading: boolean;
  error: string | null;
};

export function useRuns(
  status: RunStatus | 'all',
  search: string,
  repository: string,
  simulateError: boolean,
) {
  const [state, setState] = useState<RunsState>({
    runs: [],
    loading: true,
    error: null,
  });

  const requestId = useRef(0);

  const loadRuns = useCallback(async () => {
    const currentRequest = ++requestId.current;

    setState((previous) => ({
      ...previous,
      loading: true,
      error: null,
    }));

    try {
      const runs = await runsApi.getRuns({
        status,
        search,
        repository,
        simulateError,
      });

      if (currentRequest === requestId.current) {
        setState({
          runs,
          loading: false,
          error: null,
        });
      }
    } catch {
      if (currentRequest === requestId.current) {
        setState((previous) => ({
          ...previous,
          loading: false,
          error:
            'Не удалось загрузить список запусков. Проверьте mock-сервис и попробуйте ещё раз.',
        }));
      }
    }
  }, [status, search, repository, simulateError]);

  useEffect(() => {
    let cancelled = false;

    Promise.resolve().then(() => {
      if (!cancelled) {
        void loadRuns();
      }
    });

    return () => {
      cancelled = true;
      requestId.current += 1;
    };
  }, [loadRuns]);

  return {
    ...state,
    refetch: loadRuns,
  };
}
