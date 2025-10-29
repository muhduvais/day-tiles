import { Request, Response } from "express";
import { GoalService } from "../services/goal.service";

const goalService = new GoalService();

export class GoalController {
  static async createGoal(req: Request, res: Response) {
    try {
      const goal = await goalService.createGoal(req.body);
      res.status(201).json(goal);
    } catch (error) {
      res.status(400).json({ message: (error as Error).message });
    }
  }

  static async getAllGoals(req: Request, res: Response) {
    try {
      const goals = await goalService.getAllGoals();
      res.status(200).json(goals);
    } catch (error) {
      res.status(500).json({ message: (error as Error).message });
    }
  }

  static async getGoalById(req: Request, res: Response) {
    try {
      const goal = await goalService.getGoalById(req.params.id);
      res.status(200).json(goal);
    } catch (error) {
      res.status(404).json({ message: (error as Error).message });
    }
  }

  static async updateGoal(req: Request, res: Response) {
    try {
      const goal = await goalService.updateGoal(req.params.id, req.body);
      res.status(200).json(goal);
    } catch (error) {
      res.status(404).json({ message: (error as Error).message });
    }
  }

  static async deleteGoal(req: Request, res: Response) {
    try {
      await goalService.deleteGoal(req.params.id);
      res.status(204).send();
    } catch (error) {
      res.status(404).json({ message: (error as Error).message });
    }
  }
}
