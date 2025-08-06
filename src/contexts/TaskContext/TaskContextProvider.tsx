import { useState, useEffect } from "react";
import { initialTaskState } from "./initialTaskState";
import { TaskContext } from "./taskContext";
import type { TaskStateModel } from "../../models/TaskStateModel";

type TaskContextProviderProps = {
    children: React.ReactNode;
}

export function TaskContextProvider({ children }: TaskContextProviderProps) {
    const [state, setState] = useState<TaskStateModel>(initialTaskState);

    useEffect(() => {
        console.log(state);
    }, [state]);

    return (
        <TaskContext.Provider value={{ state, setState }}>
            {children}
        </TaskContext.Provider>
    );
}