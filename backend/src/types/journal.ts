import { Types } from "mongoose";

export interface IJournal {
  _id?: Types.ObjectId;
  goal?: Types.ObjectId;

  date: Date;
  title?: string;
  content: string;
  mood?:
    | "happy"
    | "neutral"
    | "sad"
    | "angry"
    | "anxious"
    | "excited"
    | "tired"
    | "calm";

  tags?: string[];

  createdAt?: Date;
  updatedAt?: Date;
}
