import { Types } from "mongoose";

export interface IGoal {
  _id?: Types.ObjectId;
  title: string;
  description?: string;
  startDate: Date;
  endDate?: Date;
  status: "active" | "completed" | "cancelled";
  tasks?: Types.ObjectId[];
  createdAt?: Date;
  updatedAt?: Date;
}
