export interface IJournal {
  _id?: string;
  goal?: string;
  date: Date;
  title: string;
  content: string;
  mood: "happy" | "neutral" | "sad";
  tags: string[];
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateJournalDTO {
  goal?: string;
  date: Date;
  title: string;
  content: string;
  mood?: "happy" | "neutral" | "sad";
  tags?: string[];
}

export interface UpdateJournalDTO {
  title?: string;
  content?: string;
  mood?: "happy" | "neutral" | "sad";
  tags?: string[];
}
