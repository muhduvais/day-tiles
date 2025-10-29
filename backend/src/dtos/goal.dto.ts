
export interface CreateGoalDTO {
  title: string;
  description?: string;
  startDate: Date;
  endDate?: Date;
}

export interface UpdateGoalDTO {
  title?: string;
  description?: string;
  startDate?: Date;
  endDate?: Date;
  status?: "active" | "completed" | "cancelled";
}
