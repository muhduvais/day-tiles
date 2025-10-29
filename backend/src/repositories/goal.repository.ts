import { Goal } from "../models/goal.model";
import { CreateGoalDTO, UpdateGoalDTO } from "../dtos/goal.dto";
import { IGoal } from "../types/goal";

export class GoalRepository {
  async create(data: CreateGoalDTO): Promise<IGoal> {
    const goal = new Goal(data);
    return goal.save();
  }

  async findAll(): Promise<IGoal[]> {
    return Goal.find().populate("tasks");
  }

  async findById(id: string): Promise<IGoal | null> {
    return Goal.findById(id).populate("tasks");
  }

  async update(id: string, data: UpdateGoalDTO): Promise<IGoal | null> {
    return Goal.findByIdAndUpdate(id, data, { new: true });
  }

  async delete(id: string): Promise<void> {
    await Goal.findByIdAndDelete(id);
  }
}
