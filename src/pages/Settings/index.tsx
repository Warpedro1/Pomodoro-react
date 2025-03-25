import { Container } from "../../components/Container";
import { Heading } from "../../components/Heading";
import { Input } from "../../components/Input";
import MainTemplate from "../../templates/MainTemplate";
import { useTaskContext } from "../../contexts/TaskContext/useTaskContext";
import { SaveIcon } from "lucide-react";
import { DefaultButton } from "../../components/DefaultButton";
import { TaskActionTypes } from "../../contexts/TaskContext/taskActions";
import { useRef } from "react";
import { showMessage } from "../../adapters/showMessage";

export function Settings() {
    const {state, dispatch} = useTaskContext();
    const workTimeInput = useRef<HTMLInputElement>(null);
    const shortBreakTimeInput = useRef<HTMLInputElement>(null);
    const longBreakTimeInput = useRef<HTMLInputElement>(null);

    function handleSaveSettings(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const workTime = Number(workTimeInput.current?.value);
        const shortBreakTime = Number(shortBreakTimeInput.current?.value);
        const longBreakTime = Number(longBreakTimeInput.current?.value);

        if(isNaN(workTime) || isNaN(shortBreakTime) || isNaN(longBreakTime)) {
            showMessage.error('Digite um valor válido para as configurações');
            return;
        }

        dispatch({type: TaskActionTypes.CHANGE_CONFIG, payload: {
            workTime,
            shortBreakTime,
            longBreakTime,
        }})
        showMessage.success('Configuraçòes alteradas com sucesso');
    }

    return (
        <>
            <MainTemplate>
                <Container>
                    <Heading>Configurações</Heading>
                </Container>
                <Container>
                    <p className="formRow">
                        Configure os minutos para as etapas do Pomodoro.
                    </p>
                </Container>
                <form onSubmit={handleSaveSettings}>
                    <Container>
                        <div className='formRow'>
                            <Input label='Foco(min):' type='number' id='workTime' defaultValue={state.config.workTime} ref={workTimeInput}/>
                        </div>
                    </Container>
                    <Container>
                        <div className='formRow'>
                            <Input label='Descanso Curto(min):' type='number' id='shortBreakTime' defaultValue={state.config.shortBreakTime} ref={shortBreakTimeInput}/>
                        </div>
                    </Container>
                    <Container>
                        <div className='formRow'>
                            <Input label='Descanso Longo(min):' type='number' id='longBreakTime' defaultValue={state.config.longBreakTime} ref={longBreakTimeInput}/>
                        </div>
                    </Container>
                    <Container>
                        <div className='formRow'>
                            <DefaultButton type='submit' icon={<SaveIcon />} key='save' />
                        </div>
                    </Container>
                </form>
            </MainTemplate>     
        </>
    )
}