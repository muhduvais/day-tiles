import type { ITask } from "./task";

export interface IGoal {
  _id: string;
  title: string;
  description?: string;
  startDate: string;
  endDate?: string;
  status: "active" | "completed" | "cancelled";
  tasks: ITask[];
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateGoalDTO {
  title: string;
  description?: string;
  tasks: ITask[];
  startDate: Date;
  endDate?: Date;
}

export interface UpdateGoalDTO {
  title?: string;
  description?: string;
  tasks?: ITask[];
  startDate?: Date;
  endDate?: Date;
  status?: "active" | "completed" | "cancelled";
}
