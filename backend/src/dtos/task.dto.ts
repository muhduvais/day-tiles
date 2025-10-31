import { Types } from "mongoose";

export interface CreateTaskDTO {
  goal: Types.ObjectId | undefined;
  title: string;
  description?: string;
  dueDate?: Date;
}

export interface UpdateTaskDTO {
  title?: string;
  description?: string;
  dueDate?: Date;
  isCompleted?: boolean;
}
