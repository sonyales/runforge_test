import type { RunStatus, RunSort } from '../../types/run';
import styles from './RunsFilters.module.css';

type RunsFiltersProps = {
  search: string;
  status: RunStatus | 'all';
  repository: string;
  sort: RunSort;
  onSearchChange: (v: string) => void;
  onStatusChange: (v: RunStatus | 'all') => void;
  onRepositoryChange: (v: string) => void;
  onSortChange: (v: RunSort) => void;
  repositories: string[];
};

const filters: { label: string; value: RunStatus | 'all' }[] = [
  { label: 'Все статусы', value: 'all' },
  { label: 'В очереди', value: 'queued' },
  { label: 'Выполняются', value: 'running' },
  { label: 'Успешные', value: 'succeeded' },
  { label: 'С ошибкой', value: 'failed' },
];

export function RunsFilters({
  search,
  status,
  repository,
  sort,
  onSearchChange,
  onStatusChange,
  onRepositoryChange,
  onSortChange,
  repositories,
}: RunsFiltersProps) {

  return (
    <section className={styles.filters} aria-label="Фильтры запусков">
      
      <input
        className={styles.search}
        type="search"
        value={search}
        placeholder="Поиск по запуску или репозиторию…"
        onChange={(e) => onSearchChange(e.target.value)}
        aria-label="Поиск"
      />

      <div className={styles.controls}>
        <div className={styles.tabs} aria-label="Фильтр по статусу">
          {filters.map((f) => (
            <button
              key={f.value}
              type="button"
              className={`${styles.tab} ${status === f.value ? styles.active : ''}`}
              aria-pressed={status === f.value}
              onClick={() => onStatusChange(f.value)}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className={styles.selects}>
          <label>
            Репозиторий{' '}
            <select
              value={repository}
              onChange={(e) => onRepositoryChange(e.target.value)}
            >
              <option value="all">Все репозитории</option>
              {repositories.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </label>
          
          <label>
            Сортировка{' '}
            <select
              value={sort}
              onChange={(e) => onSortChange(e.target.value as RunSort)}
            >
              <option value="newest">Сначала новые</option>
              <option value="oldest">Сначала старые</option>
              <option value="longest">Дольше выполнялись</option>
              <option value="shortest">Короче выполнялись</option>
            </select>
          </label>
        </div>
      </div>
    </section>
  );
}
