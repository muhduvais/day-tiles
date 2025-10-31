import { Task } from '../models/task.model';
import { CreateTaskDTO, UpdateTaskDTO } from '../dtos/task.dto';
import { ITask } from '../types/task';

export class TaskRepository {
  async create(data: CreateTaskDTO[]): Promise<ITask[]> {
    const createdTasks = await Task.insertMany(
      data.map((task) => ({
        ...task
      })),
    );
    return createdTasks;
  }

  async findAll(): Promise<ITask[]> {
    return Task.find().populate('goal');
  }

  async findById(id: string): Promise<ITask | null> {
    return Task.findById(id).populate('goal');
  }

  async findByGoal(goalId: string): Promise<ITask[]> {
    return Task.find({ goal: goalId });
  }

  async update(id: string, data: UpdateTaskDTO): Promise<ITask | null> {
    return Task.findByIdAndUpdate(id, data, { new: true });
  }

  async delete(id: string): Promise<void> {
    await Task.findByIdAndDelete(id);
  }
}
