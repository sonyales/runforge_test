import { Link, useParams } from 'react-router-dom';

import { RunStatusBadge } from '../../components/RunStatus/RunStatusBadge';
import { useRun } from '../../hooks/useRun';
import { formatDate } from '../../utils/formatDate';
import { formatDuration } from '../../utils/formatDuration';
import styles from './RunDetailsPage.module.css';

export function RunDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const { run, loading, error, refetch } = useRun(id);

  return (
    <main className={styles.page}>
      <Link to="/runs" className={styles.backLink}>
        ← Back to runs
      </Link>

      {loading && (
        <div className={styles.state} role="status" aria-live="polite">
          <span className={styles.spinner} />
          <span>Loading run details...</span>
        </div>
      )}

      {!loading && error && (
        <div className={styles.state} role="alert">
          <h1>Unable to load run</h1>
          <p>{error}</p>
          <button
            className={styles.action}
            type="button"
            onClick={() => void refetch()}
          >
            Retry
          </button>
        </div>
      )}

      {!loading && !error && !run && (
        <div className={styles.state}>
          <h1>Run not found</h1>
          <p>The requested run does not exist or is no longer available.</p>
        </div>
      )}

      {!loading && !error && run && (
        <>
          <header className={styles.header}>
            <div className={styles.titleBlock}>
              <p className={styles.eyebrow}>RUN DETAILS</p>
              <h1>{run.name}</h1>
              <p className={styles.repository}>
                {run.repository} <span>/</span> {run.branch}
              </p>
            </div>
            <RunStatusBadge status={run.status} />
          </header>

          <section
            className={styles.section}
            aria-labelledby="information-title"
          >
            <h2 id="information-title">Run information</h2>
            <dl className={styles.infoGrid}>
              <div>
                <dt>Run ID</dt>
                <dd>{run.id}</dd>
              </div>
              <div>
                <dt>Created</dt>
                <dd>
                  <time dateTime={run.createdAt}>
                    {formatDate(run.createdAt)}
                  </time>
                </dd>
              </div>
              <div>
                <dt>Duration</dt>
                <dd>{formatDuration(run.durationSeconds)}</dd>
              </div>
              <div>
                <dt>Repository</dt>
                <dd>{run.repository}</dd>
              </div>
              <div>
                <dt>Branch</dt>
                <dd>{run.branch}</dd>
              </div>
            </dl>
          </section>

          <section className={styles.section} aria-labelledby="logs-title">
            <h2 id="logs-title">Execution logs</h2>
            {run.logs.length > 0 ? (
              <ol className={styles.logs}>
                {run.logs.map((log, index) => (
                  <li className={styles.logLine} key={`${index}-${log}`}>
                    <span className={styles.lineNumber}>
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <code>{log}</code>
                  </li>
                ))}
              </ol>
            ) : (
              <p className={styles.muted}>No logs available.</p>
            )}
          </section>

          <section className={styles.section} aria-labelledby="result-title">
            <h2 id="result-title">Result</h2>
            <p className={run.result ? '' : styles.muted}>
              {run.result ?? 'No result available yet.'}
            </p>
          </section>
        </>
      )}
    </main>
  );
}
