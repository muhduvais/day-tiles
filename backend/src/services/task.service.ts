import { TaskRepository } from "../repositories/task.repository";
import { CreateTaskDTO, UpdateTaskDTO } from "../dtos/task.dto";

export class TaskService {
  private taskRepository: TaskRepository;

  constructor() {
    this.taskRepository = new TaskRepository();
  }

  async createTask(data: CreateTaskDTO) {
    return this.taskRepository.create([data]);
  }

  async getAllTasks() {
    return this.taskRepository.findAll();
  }

  async getTaskById(id: string) {
    const task = await this.taskRepository.findById(id);
    if (!task) throw new Error("Task not found");
    return task;
  }

  async getTasksByGoal(goalId: string) {
    return this.taskRepository.findByGoal(goalId);
  }

  async updateTask(id: string, data: UpdateTaskDTO) {
    const updated = await this.taskRepository.update(id, data);
    if (!updated) throw new Error("Task not found");
    return updated;
  }

  async deleteTask(id: string) {
    await this.taskRepository.delete(id);
  }
}
