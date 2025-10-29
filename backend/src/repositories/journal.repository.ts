import { Journal } from "../models/journal.model";
import { CreateJournalDTO, UpdateJournalDTO } from "../dtos/journal.dto";
import { IJournal } from "../types/journal";

export class JournalRepository {
  async create(data: CreateJournalDTO): Promise<IJournal> {
    const journal = new Journal(data);
    return await journal.save();
  }

  async findById(id: string): Promise<IJournal | null> {
    return await Journal.findById(id).populate("goal");
  }

  async findAll(): Promise<IJournal[]> {
    return await Journal.find().populate("goal").sort({ createdAt: -1 });
  }

  async update(id: string, data: UpdateJournalDTO): Promise<IJournal | null> {
    return await Journal.findByIdAndUpdate(id, data, { new: true });
  }

  async delete(id: string): Promise<IJournal | null> {
    return await Journal.findByIdAndDelete(id);
  }
}
