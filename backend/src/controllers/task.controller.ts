import { Request, Response } from "express";
import { TaskService } from "../services/task.service";

const taskService = new TaskService();

export class TaskController {
  static async createTask(req: Request, res: Response) {
    try {
      const task = await taskService.createTask(req.body);
      res.status(201).json(task);
    } catch (error) {
      res.status(400).json({ message: (error as Error).message });
    }
  }

  static async getAllTasks(req: Request, res: Response) {
    try {
      const tasks = await taskService.getAllTasks();
      res.status(200).json(tasks);
    } catch (error) {
      res.status(500).json({ message: (error as Error).message });
    }
  }

  static async getTaskById(req: Request, res: Response) {
    try {
      const task = await taskService.getTaskById(req.params.id);
      res.status(200).json(task);
    } catch (error) {
      res.status(404).json({ message: (error as Error).message });
    }
  }

  static async getTasksByGoal(req: Request, res: Response) {
    try {
      const tasks = await taskService.getTasksByGoal(req.params.goalId);
      res.status(200).json(tasks);
    } catch (error) {
      res.status(500).json({ message: (error as Error).message });
    }
  }

  static async updateTask(req: Request, res: Response) {
    try {
      const task = await taskService.updateTask(req.params.id, req.body);
      res.status(200).json(task);
    } catch (error) {
      res.status(404).json({ message: (error as Error).message });
    }
  }

  static async deleteTask(req: Request, res: Response) {
    try {
      await taskService.deleteTask(req.params.id);
      res.status(204).send();
    } catch (error) {
      res.status(404).json({ message: (error as Error).message });
    }
  }
}
