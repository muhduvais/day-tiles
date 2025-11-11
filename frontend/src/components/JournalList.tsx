import { useEffect, useState } from "react";
import { journalService } from "../services/journalService";
import type { IJournal } from "../types/journal";
import JournalFormModal from "./JournalFormModal";
import JournalDetailsModal from "./JournalDetailsModal";

function JournalList() {
  const [journals, setJournals] = useState<IJournal[]>([]);
  const [loading, setLoading] = useState(true);
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [selectedJournal, setSelectedJournal] = useState<IJournal | null>(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [returnToDetails, setReturnToDetails] = useState(false);

  const fetchJournals = async () => {
    setLoading(true);
    const data = await journalService.getAll();
    setJournals(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchJournals();
  }, []);

  const handleDelete = async (id: string) => {
    await journalService.delete(id);
    setJournals((prev) => prev.filter((j) => j._id !== id));
    setIsDetailsOpen(false);
  };

  const handleOpenNew = () => {
    setSelectedJournal(null);
    setIsFormModalOpen(true);
    setReturnToDetails(false);
  };

  const handleFormClose = (shouldReturn?: boolean) => {
    setIsFormModalOpen(false);

    if (shouldReturn && selectedJournal) {
      setIsDetailsOpen(true);
    } else {
      setSelectedJournal(null);
      fetchJournals();
    }
  };

  return (
    <>
      <div
        className={`flex flex-col gap-4 ${
          isFormModalOpen || isDetailsOpen ? "opacity-20" : ""
        }`}
      >
        <div className="flex justify-between items-center w-full">
          <h2 className="text-xl font-semibold">My Journals</h2>
          <button
            className="border border-white px-3 py-2 active:scale-95"
            onClick={handleOpenNew}
          >
            New Entry
          </button>
        </div>

        {loading && <p>Loading journals...</p>}
        {!loading && journals.length === 0 && <p>No journal entries yet.</p>}

        <ul className="flex flex-col gap-3">
          {journals.map((journal) => (
            <li
              key={journal._id}
              className="p-3 bg-[#1f1f1f] rounded-md hover:bg-[#2a2a2a] transition cursor-pointer"
              onClick={() => {
                setSelectedJournal(journal);
                setIsDetailsOpen(true);
              }}
            >
              <div className="flex justify-between items-center">
                <h3 className="font-semibold text-lg">
                  {journal.title || "(Untitled Entry)"}
                </h3>
                <div className="flex gap-2">
                  <button
                    className="text-sm underline"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedJournal(journal);
                      setIsFormModalOpen(true);
                      setReturnToDetails(false);
                    }}
                  >
                    Edit
                  </button>
                  <button
                    className="text-sm underline text-red-400"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDelete(journal._id!);
                    }}
                  >
                    Delete
                  </button>
                </div>
              </div>
              <p className="text-gray-400 text-sm">
                {new Date(journal.date).toLocaleDateString()} — {journal.mood}
              </p>
              <p className="mt-2 text-gray-300">
                {journal.content.slice(0, 120)}...
              </p>
            </li>
          ))}
        </ul>
      </div>

      {/* Journal Form Modal */}
      {isFormModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-opacity-50 pointer-events-auto"></div>
          <JournalFormModal
            journal={selectedJournal}
            closeModal={() => handleFormClose(returnToDetails)}
          />
        </div>
      )}

      {/* Journal Details Modal */}
      {isDetailsOpen && selectedJournal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-opacity-50 pointer-events-auto"></div>
          <JournalDetailsModal
            journal={selectedJournal}
            onClose={() => setIsDetailsOpen(false)}
            onEdit={(j) => {
              setSelectedJournal(j);
              setIsDetailsOpen(false);
              setReturnToDetails(true);
              setIsFormModalOpen(true);
            }}
            onDelete={handleDelete}
          />
        </div>
      )}
    </>
  );
}

export default JournalList;