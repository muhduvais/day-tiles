import customAxios from "../api/axiosClient";
import type { CreateJournalDTO, UpdateJournalDTO } from "../types/journal";

export const journalService = {
  async create(journalData: CreateJournalDTO) {
    const res = await customAxios.post("/journals", journalData);
    return res.data;
  },

  async getAll() {
    const res = await customAxios.get("/journals");
    return res.data;
  },

  async getById(id: string) {
    const res = await customAxios.get(`/journals/${id}`);
    return res.data;
  },

  async update(id: string, journalData: UpdateJournalDTO) {
    const res = await customAxios.put(`/journals/${id}`, journalData);
    return res.data;
  },

  async delete(id: string) {
    const res = await customAxios.delete(`/journals/${id}`);
    return res.data;
  },
};
