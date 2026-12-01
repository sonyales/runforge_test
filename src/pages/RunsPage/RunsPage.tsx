import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { RunsFilters } from '../../components/RunsFilter/RunsFilters';
import { RunsList } from '../../components/RunsList/RunsList';
import { useRuns } from '../../hooks/useRuns';
import { mockRuns } from '../../data/mockRuns';
import type { RunSort, RunStatus } from '../../types/run';
import type { Theme } from '../../types/run';
import styles from './RunsPage.module.css';
import { Sun, Moon } from "lucide-react";

type RunsPageProps = { 
    theme: Theme; 
    toggleTheme: () => void 
};

export function RunsPage({ theme, toggleTheme }: RunsPageProps) {

  const [params, setParams] = useSearchParams();
  const [search, setSearch] = useState(params.get('q') ?? '');
  const [status, setStatus] = useState<RunStatus | 'all'>(
    (params.get('status') as RunStatus | 'all') || 'all',
  );
  const [repository, setRepository] = useState(params.get('repo') ?? 'all');
  const [sort, setSort] = useState<RunSort>(
    (params.get('sort') as RunSort) || 'newest',
  );
  const [simulateError, setSimulateError] = useState(
    params.get('demoError') === '1',
  );

  useEffect(() => {

    const next = new URLSearchParams();

    if (search.trim()) next.set('q', search.trim());
    if (status !== 'all') next.set('status', status);
    if (repository !== 'all') next.set('repo', repository);
    if (sort !== 'newest') next.set('sort', sort);
    if (simulateError) next.set('demoError', '1');

    setParams(next, { replace: true });

  }, [search, status, repository, sort, simulateError, setParams]);

  const { runs, loading, error, refetch } = useRuns(
    status,
    search,
    repository,
    simulateError,
  );

  const repositories = useMemo(
    () => Array.from(new Set(mockRuns.map((r) => r.repository))).sort(),
    [],
  );

  const sortedRuns = useMemo(
    () =>
      [...runs].sort((a, b) => {
        if (sort === 'newest')
          return Date.parse(b.createdAt) - Date.parse(a.createdAt);
        if (sort === 'oldest')
          return Date.parse(a.createdAt) - Date.parse(b.createdAt);
        const da = a.durationSeconds ?? -1,
          db = b.durationSeconds ?? -1;
        return sort === 'longest' ? db - da : da - db;
      }),
    [runs, sort],
  );

  const clearFilters = () => {
    setSearch('');
    setStatus('all');
    setRepository('all');
    setSort('newest');
    setSimulateError(false);
  };

  const hasFilters =
    !!search.trim() ||
    status !== 'all' ||
    repository !== 'all' ||
    sort !== 'newest';

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <div className={styles.heading}>
          <p className={styles.eyebrow}>RUNFORGE / WORKSPACE</p>
          <h1>
            История history <em>запусков</em>
          </h1>
          <p className={styles.subtitle}>
            Все запуски AI-агентов в одном месте. Следите за ходом выполнения,
            проверяйте результаты и быстро находите нужные события.
          </p>
        </div>
        <div className={styles.headerActions}>
          <button
            className={styles.themeButton}
            onClick={toggleTheme}
            type="button"
            aria-label="Сменить тему"
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <span className={styles.total}>
            {runs.length} / {mockRuns.length} запусков
          </span>
        </div>
      </header>

      <RunsFilters
        search={search}
        status={status}
        repository={repository}
        sort={sort}
        repositories={repositories}
        onSearchChange={setSearch}
        onStatusChange={setStatus}
        onRepositoryChange={setRepository}
        onSortChange={setSort}
      />

      <div className={styles.toolbar}>
        <span className={styles.sectionLabel}>
          ПОСЛЕДНИЕ ЗАПУСКИ{' '}
          <span>
            {loading ? 'Обновление…' : `${sortedRuns.length} найдено`}
          </span>
        </span>
        <button
          className={styles.demoButton}
          type="button"
          aria-pressed={simulateError}
          onClick={() => setSimulateError((v) => !v)}
        >
          {simulateError ? 'Отключить демо-ошибку' : 'Показать ошибку'}
        </button>
      </div>

      {loading && (
        <div
          className={styles.skeletons}
          role="status"
          aria-label="Загрузка запусков"
        >
          {[1, 2, 3].map((n) => (
            <div className={styles.skeleton} key={n}>
              <i />
              <span />
              <b />
            </div>
          ))}
        </div>
      )}

      {!loading && error && (
        <div className={styles.state} role="alert">
          <span className={styles.stateMark}>!</span>
          <h2>Не удалось загрузить запуски</h2>
          <p>{error}</p>
          <div className={styles.stateActions}>
            <button
              className={styles.action}
              onClick={() => void refetch()}
              type="button"
            >
              Повторить
            </button>
          </div>
        </div>
      )}

      {!loading && !error && sortedRuns.length === 0 && (
        <div className={styles.state}>
          <span className={styles.stateMark}>⌕</span>
          <h2>{hasFilters ? 'Ничего не найдено' : 'Пока нет запусков'}</h2>
          <p>
            {hasFilters
              ? 'Измените условия поиска или сбросьте фильтры, чтобы увидеть все запуски.'
              : 'Когда агенты начнут работу, их запуски появятся здесь.'}
          </p>
          {hasFilters && (
            <button
              className={styles.action}
              onClick={clearFilters}
              type="button"
            >
              Очистить всё
            </button>
          )}
        </div>
      )}

      {!loading && !error && sortedRuns.length > 0 && (
        <RunsList runs={sortedRuns} />
      )}

    </main>
  );
}
