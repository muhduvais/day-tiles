import { useState } from "react";
import { journalService } from "../services/journalService";
import type { IJournal } from "../types/journal";

interface Props {
  journal?: IJournal | null;
  closeModal: () => void;
}

export default function JournalFormModal({ journal, closeModal }: Props) {
  const [formData, setFormData] = useState<IJournal>(
    journal || {
      date: new Date(),
      title: "",
      content: "",
      mood: "neutral",
      tags: [],
    }
  );
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formData.title || !formData.content) {
      setErrorMessage("Title and Content are required.");
      return;
    }
    setErrorMessage("");
    if (journal?._id) {
      await journalService.update(journal._id.toString(), formData);
    } else {
      await journalService.create(formData);
    }
    closeModal();
  };

  return (
    <div
      className={`goal-details-modal flex flex-col items-start justify-center gap-y-3 absolute top-36 left-1/2 transform -translate-x-1/2 p-5 bg-black w-[400px] text-gray-400 text-sm rounded-lg z-50`}
    >
      <h2 className="text-xl font-semibold mb-4">
        {journal ? "Edit Journal" : "New Journal"}
      </h2>
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-y-3 text-gray-200 w-full"
      >
        <div className="header">
          <h2>
            <span className="text-gray-50 text-xl font-bold">Add Entry</span>
          </h2>
          <p className="text-red-600 text-sm">
            {errorMessage ? errorMessage : ""}
          </p>
        </div>
        <div className="field">
          <label htmlFor="title" className="font-bold text-gray-300">
            Title
          </label>
          <input
            className="border-2 border-gray-300 text-lg w-full px-2 py-1 outline-0"
            name="title"
            placeholder="Enter the title"
            id="title"
            type="text"
            value={formData.title || ""}
            onChange={handleChange}
          />
        </div>
        <div className="field">
          <label htmlFor="content" className="font-bold text-gray-300">
            Content
          </label>
          <textarea
            className="border-2 border-gray-300 text-lg w-full px-2 py-1 outline-0"
            name="content"
            placeholder="Enter the content"
            id="content"
            onChange={handleChange}
            value={formData.content}
          />
        </div>
        <div className="field">
          <label htmlFor="mood" className="font-bold text-gray-300">
            Mood
          </label>
          <select
            className="border-2 border-gray-300 text-lg w-full px-2 py-1 outline-0"
            name="mood"
            id="mood"
            value={formData.mood || "neutral"}
            onChange={handleChange}
          >
            <option value="happy">😊 Happy</option>
            <option value="neutral">😐 Neutral</option>
            <option value="sad">😢 Sad</option>
            <option value="anxious">😰 Anxious</option>
            <option value="excited">🤩 Excited</option>
            <option value="tired">😴 Tired</option>
            <option value="calm">😌 Calm</option>
            <option value="idk">🤷‍♂️ I don't know</option>
          </select>
        </div>
        <div className="buttons flex gap-x-2 pt-3">
            <button
              type="button"
              className="px-3 py-1 bg-gray-300 text-black font-bold active:scale-90"
              onClick={closeModal}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-3 py-1 bg-gray-300 text-black font-bold active:scale-90"
            >
              {journal ? "Save Changes" : "Add Entry"}
            </button>
          </div>
      </form>
    </div>
  );
}
