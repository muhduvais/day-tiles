import customAxios from "../api/axiosClient";
import type { CreateTaskDTO, ITask, UpdateTaskDTO } from "../types/task";

export const taskService = {

  async create(data: CreateTaskDTO): Promise<ITask> {
    const res = await customAxios.post("/tasks", data);
    return res.data;
  },

  async getAll(): Promise<ITask[]> {
    const res = await customAxios.get("/tasks");
    return res.data;
  },

  async getById(id: string): Promise<ITask> {
    const res = await customAxios.get(`/tasks/${id}`);
    return res.data;
  },

  async getByGoal(goalId: string): Promise<ITask[]> {
    const res = await customAxios.get(`/tasks/goal/${goalId}`);
    return res.data;
  },

  async update(id: string, data: UpdateTaskDTO): Promise<ITask> {
    const res = await customAxios.put(`/tasks/${id}`, data);
    return res.data;
  },

  async delete(id: string): Promise<void> {
    await customAxios.delete(`/tasks/${id}`);
  },
};
