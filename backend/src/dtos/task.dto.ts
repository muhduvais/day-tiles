
export interface CreateTaskDTO {
  goal: string;
  title: string;
  description?: string;
  dueDate?: Date;
}

export interface UpdateTaskDTO {
  title?: string;
  description?: string;
  dueDate?: Date;
  isCompleted?: boolean;
}
