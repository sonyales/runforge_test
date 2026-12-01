import type { RunStatus } from '../../types/run';
import { STATUS_LABELS } from '../../types/run';
import styles from './RunStatusBadge.module.css';

type RunStatusBadgeProps = {
  status: RunStatus;
};

export function RunStatusBadge({ status }: RunStatusBadgeProps) {
  return (
    <span className={`${styles.badge} ${styles[status]}`}>
      <span className={styles.indicator} aria-hidden="true" />
      {STATUS_LABELS[status]}
    </span>
  );
}
