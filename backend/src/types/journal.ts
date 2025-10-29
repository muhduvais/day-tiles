import { Types } from "mongoose";

export interface IJournal {
  _id?: Types.ObjectId;
  goal?: Types.ObjectId;
  date: Date;
  content: string;
  mood?: "happy" | "neutral" | "sad";
  createdAt?: Date;
  updatedAt?: Date;
}
