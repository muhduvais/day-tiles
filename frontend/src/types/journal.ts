export interface IJournal {
  _id: string;
  goal?: string;
  date: string;
  content: string;
  mood: "happy" | "neutral" | "sad";
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateJournalDTO {
  goal: string;
  date: Date;
  content: string;
  mood?: "happy" | "neutral" | "sad";
}

export interface UpdateJournalDTO {
  content?: string;
  mood?: "happy" | "neutral" | "sad";
}
