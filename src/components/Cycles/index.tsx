import styles from 	'./styles.module.css'
import { useTaskContext } from '../../contexts/TaskContext/useTaskContext';
import { getNextCycle } from '../../utils/getNextCycle';
import { getNextCycleType } from '../../utils/getNextCycleType';

export function Cycles() {
  const { state } = useTaskContext();

  const cycleStep = Array.from({ length: state.currentCycle });

   
  return (
    <div className={styles.cycles}>
      <span>Ciclos:</span>

      <div className={styles.cycleDots}>
        {cycleStep.map((_, index) => {
          const nextCycle = getNextCycle(index);
          const cycleType = getNextCycleType(nextCycle);

          return (
            <span key={`${index}-${nextCycle}`} className={`${styles.cycleDot} ${styles[cycleType]}`}
            aria-label={`Ciclo ${nextCycle} - ${cycleType}`}
            title={`Ciclo ${nextCycle} - ${cycleType}`}
            ></span>
          )
        })}
      </div>
    </div>
  );
}

