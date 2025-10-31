import customAxios from '../api/axiosClient';
import type { CreateGoalDTO, IGoal, UpdateGoalDTO } from "../types/goal";

export const goalService = {
  async getAllGoals(): Promise<IGoal[]> {
    const res = await customAxios.get("/goals");
    return res.data;
  },

  async getGoalById(id: string): Promise<IGoal> {
    const res = await customAxios.get(`/goals/${id}`);
    return res.data;
  },

  async createGoal(data: CreateGoalDTO): Promise<IGoal> {
    const res = await customAxios.post("/goals", data);
    return res.data;
  },

  async updateGoal(id: string, data: UpdateGoalDTO): Promise<IGoal> {
    const res = await customAxios.put(`/goals/${id}`, data);
    return res.data;
  },

  async deleteGoal(id: string): Promise<void> {
    await customAxios.delete(`/goals/${id}`);
  },
};
