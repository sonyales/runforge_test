import { useCallback, useEffect, useRef, useState } from 'react';

import { runsApi } from '../services';
import type { Run } from '../types/run';

export function useRun(id: string | undefined) {
  const [run, setRun] = useState<Run | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const requestId = useRef(0);

  const loadRun = useCallback(async () => {
    const currentRequest = ++requestId.current;

    setLoading(true);
    setError(null);
    setRun(null);

    try {
      if (!id) {
        throw new Error('Run ID is missing');
      }

      const data = await runsApi.getRunById(id);

      if (currentRequest === requestId.current) {
        setRun(data);
      }
    } catch {
      if (currentRequest === requestId.current) {
        setError('Не удалось загрузить запуск. Попробуйте ещё раз.');
      }
    } finally {
      if (currentRequest === requestId.current) {
        setLoading(false);
      }
    }
  }, [id]);

  useEffect(() => {
    let cancelled = false;

    Promise.resolve().then(() => {
      if (!cancelled) {
        void loadRun();
      }
    });

    return () => {
      cancelled = true;
      requestId.current += 1;
    };
  }, [loadRun]);

  return {
    run,
    loading,
    error,
    refetch: loadRun,
  };
}
