import { GoalRepository } from "../repositories/goal.repository";
import { CreateGoalDTO, UpdateGoalDTO } from "../dtos/goal.dto";
import { TaskRepository } from "../repositories/task.repository";
import { IGoal, IGoalData } from "../types/goal";

export class GoalService {
  private goalRepository: GoalRepository;
  private taskRepository: TaskRepository;

  constructor() {
    this.goalRepository = new GoalRepository();
    this.taskRepository = new TaskRepository();
  }

  async createGoal(data: IGoalData) {
    try {
      const goalData = { 
        title: data.title, 
        description: data.description,
        tasks: [],
        startDate: data.startDate,
        endDate: data.endDate,
        status: data.status
       };
      const createdGoal = await this.goalRepository.create(goalData);
      if (!createdGoal) {
        throw new Error('Goal creation failed');
      }
      const tasksToCreate = data.tasks.map(task => ({
        goal: createdGoal._id,
        title: task.title,
        description: task.description,
      }));
      const createdTasks = await this.taskRepository.create(tasksToCreate);
      createdGoal.tasks = createdTasks.map(task => task._id);
      await this.goalRepository.update(createdGoal._id!.toString(), { ...createdGoal, tasks: createdTasks.map(task => task._id) });
      return createdGoal;
    } catch (error) {
      throw new Error('Error creating new goal: ' + error);
    }
  }

  async getAllGoals() {
    return await this.goalRepository.findAll();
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
