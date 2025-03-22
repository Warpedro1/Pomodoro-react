import type { TaskStateModel } from "../../models/TaskStateModel";
import type { taskActionsModel } from "./taskActions";

export function taskReducer(
    state: TaskStateModel, action: taskActionsModel
): TaskStateModel {
    switch (action.type) {
      case "START_TASK":
        return {
            ...state,
            activeTask: null,
        };
      case "INTERRUPT_TASK":
        return {
            ...state,
            activeTask: null,
        };
      case "RESET_TASK":
    }
    return state;
}
