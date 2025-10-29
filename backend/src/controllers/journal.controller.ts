import { Request, Response } from "express";
import { JournalService } from "../services/journal.service";

const journalService = new JournalService();

export class JournalController {
  static async create(req: Request, res: Response) {
    try {
      const journal = await journalService.createJournal(req.body);
      res.status(201).json(journal);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  }

  static async getAll(req: Request, res: Response) {
    try {
      const journals = await journalService.getAllJournals();
      res.status(200).json(journals);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }

  static async getById(req: Request, res: Response) {
    try {
      const journal = await journalService.getJournalById(req.params.id);
      res.status(200).json(journal);
    } catch (error: any) {
      res.status(404).json({ message: error.message });
    }
  }

  static async update(req: Request, res: Response) {
    try {
      const journal = await journalService.updateJournal(req.params.id, req.body);
      res.status(200).json(journal);
    } catch (error: any) {
      res.status(404).json({ message: error.message });
    }
  }

  static async delete(req: Request, res: Response) {
    try {
      await journalService.deleteJournal(req.params.id);
      res.status(204).send();
    } catch (error: any) {
      res.status(404).json({ message: error.message });
    }
  }
}
