import type { Run } from '../../types/run';
import { RunCard } from '../RunCard/RunCard';
import styles from './RunsList.module.css';

type RunsListProps = { runs: Run[] };

export function RunsList({ runs }: RunsListProps) {
  return (
    <div className={styles.list}>
      {runs.map((run) => (
        <RunCard key={run.id} run={run} />
      ))}
    </div>
  );
}
