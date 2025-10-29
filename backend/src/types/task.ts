import { Types } from "mongoose";

export interface ITask {
  _id?: Types.ObjectId;
  goal: Types.ObjectId;
  title: string;
  description?: string;
  dueDate?: Date;
  isCompleted: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}
