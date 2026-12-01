import { Link } from 'react-router-dom';

import { formatDate } from '../../utils/formatDate';
import { formatDuration } from '../../utils/formatDuration';
import type { Run } from '../../types/run';
import { RunStatusBadge } from '../RunStatus/RunStatusBadge';
import styles from './RunCard.module.css';

type RunCardProps = { run: Run };

export function RunCard({ run }: RunCardProps) {
  return (
    <Link to={`/runs/${run.id}`} className={styles.card}>
      <div className={styles.main}>
        <h2 className={styles.name}>{run.name}</h2>
        <span className={styles.repository}>{run.repository}</span>
        <span className={styles.branch}>Branch: {run.branch}</span>
      </div>
      <RunStatusBadge status={run.status} />
      <div className={styles.meta}>
        <time dateTime={run.createdAt}>{formatDate(run.createdAt)}</time>
        <span>Duration: {formatDuration(run.durationSeconds)}</span>
      </div>
    </Link>
  );
}
