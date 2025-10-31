import { useState } from "react";
import ManageTasksModal from "./ManageTasksModal";
import { goalService } from "../services/goalService";

type ITask = {
  title: string;
  description: string;
};

interface IFormData {
  title: string;
  description: string;
  tasks: ITask[];
  status: "active" | "completed" | "cancelled";
  startDate: Date;
  endDate: Date;
}

const initialFormData: IFormData = {
  title: "",
  description: "",
  tasks: [],
  status: "active",
  startDate: new Date(),
  endDate: new Date(),
};
const SetGoalModal = ({ closeModal }: { closeModal: () => void }) => {
  const [formData, setFormData] = useState(initialFormData);
  const [tasks, setTasks] = useState(initialFormData.tasks);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleValueChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { id, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [id]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formData.title || !formData.description) {
      setErrorMessage("Title and Description are required.");
      return;
    }
    if (tasks.length === 0) {
      setErrorMessage("At least one task is required.");
      return;
    }
    setErrorMessage("");
    await goalService.createGoal({
      ...formData,
      startDate: new Date(formData.startDate),
      endDate: new Date(formData.endDate),
      tasks,
    });
    closeModal();
  };

  const closeTaskModal = () => {
    setIsTaskModalOpen(false);
  };

  return (
    <>
      <div
        className={`goal-details-modal flex flex-col items-start justify-center gap-y-3 absolute top-36 left-1/2 transform -translate-x-1/2 p-5 bg-black w-[400px] text-gray-400 text-sm rounded-lg z-50 ${
          isTaskModalOpen ? "opacity-5" : ""
        }`}
      >
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-y-3 text-gray-200 w-full"
        >
          <div className="header">
            <h2>
              <span className="text-gray-50 text-xl font-bold">
                Set new goal
              </span>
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
              className="border-2 border-gray-300 text-xl w-full px-2 py-1 outline-0"
              placeholder="Enter the title"
              id="title"
              type="text"
              value={formData.title}
              onChange={handleValueChange}
            />
          </div>
          <div className="field">
            <label htmlFor="description" className="font-bold text-gray-300">
              Description
            </label>
            <input
              className="border-2 border-gray-300 text-xl w-full px-2 py-1 outline-0"
              placeholder="Enter the description"
              id="description"
              type="text"
              value={formData.description}
              onChange={handleValueChange}
            />
          </div>
          <div className="field">
            <label htmlFor="tasks" className="font-bold text-gray-300">
              Tasks
              <span className="text-gray-400 font-semibold text-xs">{` (${
                tasks.length
              } task${tasks.length !== 1 ? "s" : ""} added)`}</span>
            </label>
            <button
              type="button"
              className="border-2 border-gray-300 text-sm font-bold bg-gray-300 text-black text-center w-full px-2 py-1 outline-0 cursor-default active:scale-95"
              id="tasks"
              onClick={() => setIsTaskModalOpen(true)}
            >
              - Click to add or remove tasks -
            </button>
          </div>
          <div className="field">
            <label htmlFor="start-date" className="font-bold text-gray-300">
              Start Date
            </label>
            <input
              className="border-2 border-gray-300 text-xl w-full px-2 py-1 outline-0"
              id="start-date"
              type="date"
              value={
                formData?.startDate &&
                !isNaN(new Date(formData.startDate).getTime())
                  ? new Date(formData.startDate).toISOString().split("T")[0]
                  : ""
              }
              onChange={(e) =>
                setFormData({
                  ...formData,
                  startDate: e.target.value
                    ? new Date(e.target.value)
                    : new Date(Date.now()),
                })
              }
            />
          </div>

          <div className="field">
            <label htmlFor="end-date" className="font-bold text-gray-300">
              End Date
            </label>
            <input
              className="border-2 border-gray-300 text-xl w-full px-2 py-1 outline-0"
              id="end-date"
              type="date"
              value={
                formData?.endDate &&
                !isNaN(new Date(formData.endDate).getTime())
                  ? new Date(formData.endDate).toISOString().split("T")[0]
                  : ""
              }
              onChange={(e) =>
                setFormData({
                  ...formData,
                  endDate: e.target.value
                    ? new Date(e.target.value)
                    : new Date(Date.now()),
                })
              }
            />
          </div>

          <div className="buttons flex gap-x-2">
            <button
              type="button"
              className="px-3 py-1 bg-gray-300 text-black font-bold active:scale-90"
              onClick={closeModal}
            >
              Close
            </button>
            <button
              type="submit"
              className="px-3 py-1 bg-gray-300 text-black font-bold active:scale-90"
            >
              Submit
            </button>
          </div>
        </form>
      </div>

      {isTaskModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-opacity-50 pointer-events-auto"></div>
          <ManageTasksModal
            tasks={tasks}
            setTasks={setTasks}
            closeModal={closeTaskModal}
          />
        </div>
      )}
    </>
  );
};

export default SetGoalModal;
