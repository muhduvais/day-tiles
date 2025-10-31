import { Types } from "mongoose";
import { ITask } from "./task";

export interface IGoal {
  _id?: Types.ObjectId;
  title: string;
  description?: string;
  startDate: Date;
  endDate?: Date;
  status: "active" | "completed" | "cancelled";
  tasks?: (Types.ObjectId | undefined)[];
  createdAt?: Date;
  updatedAt?: Date;
}

export interface IGoalData {
  _id?: Types.ObjectId;
  title: string;
  description?: string;
  startDate: Date;
  endDate?: Date;
  status: "active" | "completed" | "cancelled";
  tasks: ITask[] | [];
  createdAt?: Date;
  updatedAt?: Date;
}
