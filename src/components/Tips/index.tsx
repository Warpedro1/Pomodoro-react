import { useTaskContext } from "../../contexts/TaskContext/useTaskContext";
import { getNextCycle } from "../../utils/getNextCycle";
import { getNextCycleType } from "../../utils/getNextCycleType";

export function Tips() {
  const {state} = useTaskContext();
  const nextCycle = getNextCycle( state.currentCycle);
  const nextCycleType = getNextCycleType(nextCycle)

  const activeTaskTips = {
    workTime: <span>Foque por {state.config.workTime} minutos</span>,
    shortBreakTime: <span>Respire por {state.config.shortBreakTime} minutos</span>,
    longBreakTime:<span>Descanse bem por {state.config.longBreakTime} minutos</span>
  }

  const inactiveTaskTips = {
    workTime: <span>A proxima atividade é de {state.config.workTime} minutos</span>,
    shortBreakTime: <span>O proximo descanso é de {state.config.shortBreakTime} minutos</span>,
    longBreakTime:<span>O proximo descanso é de {state.config.longBreakTime}</span>  
  }

  return(
    <>
        {!!state.activeTask && activeTaskTips[state.activeTask.type]}
        {!state.activeTask && inactiveTaskTips[nextCycleType]}
    </>
  );
}