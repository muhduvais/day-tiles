export interface ITask {
  _id?: string;
  goal?: string;
  title: string;
  description?: string;
  dueDate?: string;
  isCompleted?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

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