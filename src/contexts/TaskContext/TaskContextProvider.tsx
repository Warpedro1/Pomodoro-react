import { useEffect, useReducer, useRef } from 'react';
import { initialTaskState } from './initialTaskState';
import { TaskContext } from './TaskContext';
import { taskReducer } from './taskReducer';
import TimerWorkerManager from '../../workers/TimerWorkerManager';
import { TaskActionTypes } from './taskActions';
import { loadBeep } from '../../utils/loadBeep';

type TaskContextProviderProps = {
    children: React.ReactNode;
}

export function TaskContextProvider({ children }: TaskContextProviderProps) {
  const [state, dispatch] = useReducer(taskReducer,initialTaskState, () => {
    const savedState = localStorage.getItem('state');

    if(!savedState) {
      return initialTaskState;
    }

    const parsedSavedState = JSON.parse(savedState);
    return {
      ...parsedSavedState, 
      activeTask: null,
      formattedSecondsRemaining: '00:00',
      secondsRemaining: 0,
    };
  });
  const playBeepRef = useRef<ReturnType<typeof loadBeep>>(null);

  const worker = TimerWorkerManager.getInstance();

  worker.onmessage(e => {
    const countDownSeconds = e.data;
    
    if(countDownSeconds <= 0) {
      playBeepRef.current?.();
      playBeepRef.current = null;
      dispatch({type: TaskActionTypes.COMPLETE_TASK});
    }else{
      dispatch({type: TaskActionTypes.COUNT_DOWN, payload: {secondsRemaining: countDownSeconds}});
    }
  });

  useEffect(() => {
    localStorage.setItem('state', JSON.stringify(state));

    if(!state.activeTask) {
       worker.terminate();
    }

    document.title = state.activeTask ? `${state.formattedSecondsRemaining} - Pomodoro` : 'Pomodoro';

    worker.postMessage(state);
  }, [worker, state]);

  useEffect(()=> {
    if(state.activeTask && !playBeepRef.current) {
      playBeepRef.current = loadBeep();
    }
    
  },[state.activeTask])

  return (
    <TaskContext.Provider value={{ state, dispatch }}>
      {children}
    </TaskContext.Provider>
  );
}
