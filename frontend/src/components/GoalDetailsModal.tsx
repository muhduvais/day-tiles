import { goalService } from "../services/goalService";
import type { IGoal } from "../types/goal";

const GoalDetailsModal = ({
  goal,
  setSelectedGoal,
  updateGoals,
}: {
  goal: IGoal;
  setSelectedGoal: (data: IGoal | null) => void;
  updateGoals: () => void;
}) => {

  const handleDelete = async (goalId: string) => {
    await goalService.deleteGoal(goalId);
    updateGoals();
    setSelectedGoal(null);
  }

  return (
    <div
      className="goal-details-modal absolute top-5 -left-2 p-5 bg-black w-[550px] text-gray-400 text-sm rounded-lg z-50"
      onMouseOver={() => setSelectedGoal(goal)}
      onMouseLeave={() => setSelectedGoal(null)}
    >
      <div className="header flex justify-between">
        <h2>
          <span className="text-gray-50 text-lg font-bold">{goal.title}</span>
        </h2>
        <div className="links flex gap-x-3">
          <button className="underline text-blue-500 cursor-pointer active:scale-95">View Goals</button>
          <button className="underline text-red-700 cursor-pointer active:scale-95" onClick={() => handleDelete(goal._id)}>Delete</button>
        </div>
      </div>
      <hr color="gray" className="my-2" />
      <p>
        Description:{" "}
        <span className="text-gray-50 text-md font-semibold">
          {goal.description}
        </span>
      </p>
      <p>
        Status:{" "}
        <span className="text-gray-50 text-xs font-semibold px-2 rounded-lg bg-green-700">
          {goal.status}
        </span>
      </p>
      <p>
        Created at:{" "}
        <span className="text-gray-50 text-md font-semibold">
          {goal.startDate
            ? new Date(goal.startDate).toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              })
            : "—"}
        </span>
      </p>
      <p>
        End date:{" "}
        <span className="text-gray-50 text-md font-semibold">
          {goal.endDate
            ? new Date(goal.endDate).toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              })
            : "—"}
        </span>
      </p>
    </div>
  );
};

export default GoalDetailsModal;
