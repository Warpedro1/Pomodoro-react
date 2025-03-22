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

type actionType = {
	type: 'Start' | 'stop';
}

export function MainForm() {
  const { state, setState } = useTaskContext();
  const taskNameInput = useRef<HTMLInputElement>(null);
  
  const nextCycle = getNextCycle(state.currentCycle);
  const nextCycleType = getNextCycleType(nextCycle);

  const [tempo, dispatch] = useReducer(
	(state, action: actionType) => {
		switch (action.type) {
			case 'Start':
				return {
					...state,
					activeTask: action.payload,
					secondsRemaining: action.payload.duration * 60,
					formattedSecondsRemaining: formatSecToMin(action.payload.duration * 60),
				};
			case 'stop':
				return {
					...state,
					activeTask: null,
					secondsRemaining: 0,
					formattedSecondsRemaining: ,
				};
		}
  },state );

  function handleCreateNewTask(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();


    if (taskNameInput.current === null) return;

    const taskName = taskNameInput.current.value.trim();

    if (!taskName) {
      alert('Digite o nome da tarefa');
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

    const secondsRemaining = newTask.duration * 60;

    setState(prevState => {
      return {
        ...prevState,
        config: { ...prevState.config },
        activeTask: newTask,
        currentCycle: nextCycle, // Conferir
        secondsRemaining, // Conferir
        formattedSecondsRemaining: formatSecToMin(secondsRemaining), // Conferir
        tasks: [...prevState.tasks, newTask],
      };
    });
  }

  function handleInterruptTask(e: React.MouseEvent<HTMLButtonElement>) {
    e.preventDefault();

    setState(prevState => {
      return { ...prevState, 
        activeTask: null,
        secondsRemaining: 0,
        formattedSecondsRemaining: '00:00',
        tasks: prevState.tasks.map(task => {
          if (task.id === prevState.activeTask?.id) {
            return { ...task, interruptDate: Date.now() };
          }
          return task;
        }),
      };
    });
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
          <p>25</p>
        </div>
        {!state.activeTask && (
          <div className='formRow'>
            <Cycles />
          </div>
        )}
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

