import { Schema, model } from "mongoose";
import { IJournal } from "../types/journal";

const journalSchema = new Schema<IJournal>(
  {
    goal: { type: Schema.Types.ObjectId, ref: "Goal" },
    date: { type: Date, required: true },
    content: { type: String, required: true },
    mood: { type: String, enum: ["happy", "neutral", "sad"], default: "neutral" },
  },
  { timestamps: true }
);

export const Journal = model<IJournal>("Journal", journalSchema);
