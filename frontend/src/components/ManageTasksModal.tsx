import { useRef, useState } from "react";

type ITask = {
  title: string;
  description: string;
};

const ManageTasksModal = ({
  tasks,
  setTasks,
  closeModal,
}: {
  tasks: ITask[];
  setTasks: React.Dispatch<React.SetStateAction<ITask[]>>;
  closeModal: () => void;
}) => {
  const inputRef = useRef<HTMLInputElement | null>(null);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
  });

  const handleValueChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [id]: value,
    }));
  };

  const handleAddTask = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formData.title) return;
    if (!formData.description) return;
    setTasks((prevTasks) => [...prevTasks, formData]);
    setFormData({ title: "", description: "" });
    inputRef.current?.focus();
  };

  const handleDeleteTask = (index: number) => {
    setTasks((prevTasks) => prevTasks.filter((_, i) => i !== index));
  };

  return (
    <div className="main-container flex flex-col gap-y-3 absolute top-36 left-1/2 transform -translate-x-1/2 z-50">
      <div className="goal-details-modal flex flex-col items-start justify-center gap-y-3 p-5 bg-black w-[400px] text-gray-400 text-sm rounded-lg">
        <form
          onSubmit={handleAddTask}
          className="flex flex-col gap-y-3 text-gray-200 w-full"
        >
          <h2>
            <span className="text-gray-50 text-xl font-bold">Add Task</span>
          </h2>
          <div className="field">
            <label htmlFor="title">Title</label>
            <input
              className="border-2 border-gray-300 text-xl w-full px-2 py-1 outline-0"
              placeholder="Enter the title"
              id="title"
              type="text"
              value={formData.title}
              onChange={handleValueChange}
              ref={inputRef}
            />
          </div>
          <div className="field">
            <label htmlFor="description">Description</label>
            <input
              className="border-2 border-gray-300 text-xl w-full px-2 py-1 outline-0"
              placeholder="Enter the description"
              id="description"
              type="text"
              value={formData.description}
              onChange={handleValueChange}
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
              className="px-3 py-1 bg-gray-300 text-black font-bold active:scale-90"
              type="submit"
            >
              Add
            </button>
          </div>
        </form>
      </div>

      <div className="goal-details-modal flex flex-col items-start justify-center gap-y-3 p-5 bg-black w-[400px] text-gray-400 text-sm rounded-lg">
        <h2>
          <span className="text-gray-50 text-xl font-bold">Existing Tasks</span>
        </h2>
        <ul className={`w-full ${tasks.length > 4 ? "max-h-60 overflow-y-auto" : ""}`}>
          {tasks.length === 0 && <p>No tasks added yet.</p>}
          {tasks.length > 0 &&
            tasks.map((task: ITask, index: number) => (
              <>
                <li key={index} className="mb-2 flex justify-between items-center">
                  <div className="left flex gap-x-2 items-center">
                    <p className="text-gray-500">{index + 1}.</p>
                    <div className="tasks">
                      <p className="font-semibold">{task.title}</p>
                      <p className="text-sm text-gray-500">{task.description}</p>
                    </div>
                  </div>
                  <div className="right">
                    <p className="underline text-red-700 pr-3 cursor-pointer" onClick={() => handleDeleteTask(index)}>delete</p>
                  </div>
                </li>
                {index < tasks.length - 1 && (
                  <hr className="my-2 border-gray-600" />
                )}
              </>
            ))}
        </ul>
      </div>
    </div>
  );
};

export default ManageTasksModal;
