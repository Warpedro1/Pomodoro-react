import { Cycles } from '../Cycles';
import { DefaultButton } from '../DefaultButton';
import { useReducer, useRef } from 'react';
import type { TaskModel } from '../../models/TaskModel';
import { useTaskContext } from '../../contexts/TaskContext/useTaskContext';
import { Input } from '../Input';
import { PauseCircleIcon, PlayCircleIcon, StopCircleIcon } from 'lucide-react';
import { getNextCycle } from '../../utils/getNextCycle';
import { getNextCycleType } from '../../utils/getNextCycleType';
import { formatSecToMin } from '../../utils/formatSecToMin';
import { TaskActionTypes } from '../../contexts/TaskContext/taskActions';
import TimerWorkerManager from '../../workers/TimerWorkerManager';
import { Tips } from '../Tips';
import { showMessage } from '../../adapters/showMessage';


type actionType = {
	type: 'Start' | 'stop';
}

export function MainForm() {
  const { state, dispatch } = useTaskContext();
  const taskNameInput = useRef<HTMLInputElement>(null);
  
  const nextCycle = getNextCycle(state.currentCycle);
  const nextCycleType = getNextCycleType(nextCycle);


  function handleCreateNewTask(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();


    if (taskNameInput.current === null) return;

    const taskName = taskNameInput.current.value.trim();

    if (!taskName) {
      showMessage.dismiss();
      showMessage.warning('Digite o nome da tarefa');
      return;
    }

    const newTask: TaskModel = { 
      id: Date.now().toString(),
      name: taskName,
      startDate: Date.now(),
      completeDate: null,
      interruptDate: null,
      duration: state.config[nextCycleType],
      type: nextCycleType,
    };

	  dispatch({type: TaskActionTypes.START_TASK, payload: newTask});
    showMessage.dismiss();
    showMessage.success('Tarefa iniciada');
	}

  function handleInterruptTask(e: React.MouseEvent<HTMLButtonElement>) {
    e.preventDefault();
	  dispatch({type: TaskActionTypes.INTERRUPT_TASK});
    showMessage.dismiss();
    showMessage.info('Tarefa interrompida');
  }

  return (
    <form onSubmit={handleCreateNewTask} className='form' action=''>
        <div className='formRow'>
          <Input
            label='task'
            id='meuInput'
            type='text'
            placeholder='Digite algo'
            ref={taskNameInput}
            disabled={!!state.activeTask}
          />
        </div>

        <div className='formRow'>
          <Tips/>
        </div>
        
		<div className='formRow'>
		<Cycles />
		</div>
        
        {!state.activeTask ? (
          <div className='formRow'>
            <DefaultButton 
            type='submit' 
            icon={<PlayCircleIcon />} 
            key='play' 
            /> 
          </div>  
        ) : (
          <div className='formRow'>
            <DefaultButton
            type='button'
            onClick={handleInterruptTask} 
            icon={<StopCircleIcon />}  
            color='red'
            key='stop'
            /> 
          </div>
        )}
      </form>
  );
}

