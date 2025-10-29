import { GoalRepository } from "../repositories/goal.repository";
import { CreateGoalDTO, UpdateGoalDTO } from "../dtos/goal.dto";

export class GoalService {
  private goalRepository: GoalRepository;

  constructor() {
    this.goalRepository = new GoalRepository();
  }

  async createGoal(data: CreateGoalDTO) {
    return this.goalRepository.create(data);
  }

  async getAllGoals() {
    return this.goalRepository.findAll();
  }

  async getGoalById(id: string) {
    const goal = await this.goalRepository.findById(id);
    if (!goal) throw new Error("Goal not found");
    return goal;
  }

  async updateGoal(id: string, data: UpdateGoalDTO) {
    const updatedGoal = await this.goalRepository.update(id, data);
    if (!updatedGoal) throw new Error("Goal not found");
    return updatedGoal;
  }

  async deleteGoal(id: string) {
    await this.goalRepository.delete(id);
  }
}
