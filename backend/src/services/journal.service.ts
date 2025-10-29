import { JournalRepository } from "../repositories/journal.repository";
import { CreateJournalDTO, UpdateJournalDTO } from "../dtos/journal.dto";

export class JournalService {
  private journalRepo: JournalRepository;

  constructor() {
    this.journalRepo = new JournalRepository();
  }

  async createJournal(data: CreateJournalDTO) {
    return await this.journalRepo.create(data);
  }

  async getAllJournals() {
    return await this.journalRepo.findAll();
  }

  async getJournalById(id: string) {
    const journal = await this.journalRepo.findById(id);
    if (!journal) throw new Error("Journal not found");
    return journal;
  }

  async updateJournal(id: string, data: UpdateJournalDTO) {
    const updated = await this.journalRepo.update(id, data);
    if (!updated) throw new Error("Journal not found");
    return updated;
  }

  async deleteJournal(id: string) {
    const deleted = await this.journalRepo.delete(id);
    if (!deleted) throw new Error("Journal not found");
    return deleted;
  }
}
