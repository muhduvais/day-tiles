import { Types } from "mongoose";

export interface CreateGoalDTO {
  title: string;
  description?: string;
  tasks: (Types.ObjectId | undefined)[];
  startDate: Date;
  endDate?: Date;
  status?: "active" | "completed" | "cancelled";
}

export interface UpdateGoalDTO {
  title?: string;
  description?: string;
  tasks: (Types.ObjectId | undefined)[];
  startDate?: Date;
  endDate?: Date;
  status?: "active" | "completed" | "cancelled";
}
