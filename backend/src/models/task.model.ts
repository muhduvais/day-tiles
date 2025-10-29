import { Schema, model } from "mongoose";
import { ITask } from "../types/task";

const taskSchema = new Schema<ITask>(
  {
    goal: { type: Schema.Types.ObjectId, ref: "Goal", required: true },
    title: { type: String, required: true },
    description: String,
    dueDate: Date,
    isCompleted: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const Task = model<ITask>("Task", taskSchema);
