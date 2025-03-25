import type { TaskStateModel } from '../../models/TaskStateModel';
import { formatSecToMin } from '../../utils/formatSecToMin';
import { getNextCycle } from '../../utils/getNextCycle';
import { initialTaskState } from './initialTaskState';
import { type TaskActionModel, TaskActionTypes } from './taskActions';

export function taskReducer(
  state: TaskStateModel,
  action: TaskActionModel,
): TaskStateModel {
  switch (action.type) {
    case TaskActionTypes.START_TASK: {
      const newTask = action.payload;
      const secondsRemaining = newTask.duration * 60;
      const nextCycle = getNextCycle(state.currentCycle);

      return {
        ...state,
        activeTask: newTask,
        secondsRemaining,
        formattedSecondsRemaining: formatSecToMin(secondsRemaining),
        currentCycle: nextCycle,
        tasks: [...state.tasks, newTask],
      };
    }
    case TaskActionTypes.INTERRUPT_TASK: {
       return {
        ...state,
        activeTask: null,
        secondsRemaining: 0,
        formattedSecondsRemaining: '00:00',
        tasks: state.tasks.map(task => {
          if (task.id === state.activeTask?.id) {
            return { ...task, interruptDate: Date.now() };
          }
          return task;
        }),
      };
    }
    case TaskActionTypes.RESET_STATE: {
      return { ...initialTaskState };
    }
    case TaskActionTypes.COUNT_DOWN: {
      return {
        ...state,
        secondsRemaining: action.payload.secondsRemaining,  
        formattedSecondsRemaining: formatSecToMin(action.payload.secondsRemaining),
      };
    }
    case TaskActionTypes.COMPLETE_TASK: {

      return {
        ...state,
        activeTask: null,
        formattedSecondsRemaining: '00:00',
        secondsRemaining: 0,
        tasks: state.tasks.map(task => {
          if(task.id === state.activeTask?.id){
            return {
              ...task,
              completeDate: Date.now(),
            }
          }
          return task;
        }),
      };
    }
    case TaskActionTypes.CHANGE_CONFIG: {
      return {
        ...state,
        config: action.payload,
      };
    }
  }

  // Sempre deve retornar o estado
  return state;
}
