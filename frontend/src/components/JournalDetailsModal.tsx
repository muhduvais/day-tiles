import type { IJournal } from "../types/journal";

interface Props {
  journal: IJournal;
  onClose: () => void;
  onEdit: (journal: IJournal) => void;
  onDelete: (id: string) => void;
}

function JournalDetailsModal({ journal, onClose, onEdit, onDelete }: Props) {
  return (
    <>
      <div className="journal-details-modal flex flex-col items-start justify-center gap-y-3 absolute top-36 left-1/2 transform -translate-x-1/2 p-5 bg-black w-[400px] text-gray-400 text-sm rounded-lg z-50">
        <button
          className="absolute top-3 right-3 text-gray-400 hover:text-white"
          onClick={onClose}
        >
          ✕
        </button>

        <h2 className="text-2xl font-bold mb-2">
          {journal.title || "(Untitled Entry)"}
        </h2>

        <p className="text-gray-400 text-sm mb-3">
          {new Date(journal.date).toLocaleDateString()} — Mood:{" "}
          <span className="capitalize">{journal.mood}</span>
        </p>

        {journal.tags && journal.tags.length > 0 && (
          <div className="mb-3 flex flex-wrap gap-2">
            {journal.tags.map((tag, i) => (
              <span
                key={i}
                className="text-xs bg-gray-700 px-2 py-1 rounded-full text-gray-200"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        <p className="text-gray-200 leading-relaxed whitespace-pre-wrap">
          {journal.content}
        </p>

        <div className="buttons flex gap-x-2 pt-3">
          <button
            onClick={() => onEdit(journal)}
            className="px-3 py-1 bg-gray-300 text-black font-bold active:scale-90"
          >
            Edit
          </button>
          <button
            onClick={() => onDelete(journal._id!)}
            className="px-3 py-1 bg-gray-300 text-black font-bold active:scale-90"
          >
            Delete
          </button>
        </div>
      </div>
    </>
  );
}

export default JournalDetailsModal;
