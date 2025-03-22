import type { TaskModel } from "../../models/TaskModel";

export type taskActionsTypes = 'START_TASK' | 'INTERRUPT_TASK' | 'RESET_TASK';

export type taskActionsModel = {
	type: taskActionsTypes;
	payload?: TaskModel;
}
