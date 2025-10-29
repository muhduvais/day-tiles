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
