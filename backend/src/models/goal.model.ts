import { Schema, model } from "mongoose";
import { IGoal } from "../types/goal";
import "./task.model";

const goalSchema = new Schema<IGoal>(
  {
    title: { type: String, required: true },
    description: String,
    startDate: { type: Date, required: true },
    endDate: Date,
    status: {
      type: String,
      enum: ["active", "completed", "cancelled"],
      default: "active",
    },
    tasks: [{ type: Schema.Types.ObjectId, ref: "Task" }],
  },
  { timestamps: true }
);

export const Goal = model<IGoal>("Goal", goalSchema);
