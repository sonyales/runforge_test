import { useCallback, useState } from 'react';

import { runsApi } from '../services/runs';
import type { Run, RunsQuery } from '../types/run';

export function useRuns(query: RunsQuery) {
  const [runs, setRuns] = useState<Run[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadRuns = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const data = await runsApi.getRuns(query);

      setRuns(data);
    } catch {
      setError('Не удалось загрузить список запусков');
    } finally {
      setLoading(false);
    }
  }, [query]);

    loadRuns()

  return {
    runs,
    loading,
    error,
    refetch: loadRuns,
  };
}