import { DefaultButton } from '../Button';
import { Cycles } from '../Cycles';
import { Input } from '../Input';
import styles from 	'./styles.module.css'
import { PlayCircleIcon, TimerIcon } from 'lucide-react';
import { useRef, useState } from 'react';
import { useTaskContext } from '../../contexts/TaskContext/useTaskContext';
import type { TaskModel } from '../../models/TaskModel';

function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
  event.preventDefault();
  console.log('submit');
}

function handleChange(setTaskName: (taskName: string) => void) {
  return (event: React.ChangeEvent<HTMLInputElement>) => {
    setTaskName(event.target.value);
  }
}


export function MainForm() {
  const { setState } = useTaskContext(); 
  const taskNameInput = useRef<HTMLInputElement>(null);
  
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
    duration: 1,
    type: 'workTime',
  };

  const secondsRemaining = newTask.duration * 60;

  setState(prevState => {
    return {
      ...prevState,
      config: { ...prevState.config },
      activeTask: newTask,
      currentCycle: 1, // Conferir
      secondsRemaining, // Conferir
      formattedSecondsRemaining: '00:00', // Conferir
      tasks: [...prevState.tasks, newTask],
    };
  })

  return (
    <form onSubmit={handleSubmit} className='form' action=''>
        <div className='formRow'>
          <Input
            label='task'
            id='meuInput'
            type='text'
            placeholder='Digite algo'
            ref={taskNameInput}
          />
        </div>

        <div className='formRow'>
          <p>25</p>
        </div>

        <div className='formRow'>
          <Cycles />
        </div>

        <div className='formRow'>
          <DefaultButton icon={<PlayCircleIcon />} />
        </div>

        <button type='button'>Submit</button>
      </form>
  );
}

