import { Schema, model } from "mongoose";
import { IJournal } from "../types/journal";

const journalSchema = new Schema<IJournal>(
  {
    goal: { type: Schema.Types.ObjectId, ref: "Goal" },
    date: { type: Date, required: true, default: Date.now },
    title: { type: String },
    content: { type: String, required: true },

    mood: {
      type: String,
      enum: ["happy", "neutral", "sad", "angry", "anxious", "excited", "tired", "calm", "idk"],
      default: "neutral",
    },

    tags: [{ type: String }],

  },
  { timestamps: true }
);

journalSchema.index({ date: -1 });
journalSchema.index({ tags: 1 });
journalSchema.index({ mood: 1 });

export const Journal = model<IJournal>("Journal", journalSchema);
