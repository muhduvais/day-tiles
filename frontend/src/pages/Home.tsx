import { useEffect, useState } from "react";
import type { IGoal } from "../types/goal";
import { goalService } from "../services/goalService";
import { taskService } from "../services/taskService";
import type { ITask } from "../types/task";
import GoalDetailsModal from "../components/GoalDetailsModal";
import SetGoalModal from "../components/SetGoalModal";
import JournalList from "../components/JournalList";
import { CirclePlus, Flag, LayoutList, Notebook } from "lucide-react";

function Home() {
  const [goals, setGoals] = useState<IGoal[]>([]);
  const [selectedGoal, setSelectedGoal] = useState<IGoal | null>(null);
  const [loading, setLoading] = useState(true);
  const [isSetGoalOpen, setIsSetGoalOpen] = useState(false);
  const [showJournals, setShowJournals] = useState(false);
  const [showTasks, setShowTasks] = useState(true);

  const fetchGoals = async () => {
    try {
      const data = await goalService.getAllGoals();
      console.log("Goals: ", data);
      setGoals(data);
    } catch (err) {
      console.error("Failed to fetch goals:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGoals();
  }, []);

  const handleSelectedGoal = (data: IGoal | null) => {
    setSelectedGoal(data);
  };

  const handleCheck = async (
    goalId: string,
    taskId: string,
    toggle: boolean
  ) => {
    setGoals((prevGoals) =>
      prevGoals.map((goal: IGoal) =>
        goal._id === goalId
          ? {
              ...goal,
              tasks: goal.tasks.map((task: ITask) =>
                task._id === taskId
                  ? {
                      ...task,
                      isCompleted: !task.isCompleted,
                    }
                  : task
              ),
            }
          : goal
      )
    );
    try {
      await taskService.update(taskId, { isCompleted: toggle });
    } catch (error) {
      console.error("Failed to update task:", error);
    }
  };

  const handleSetGoalModalClose = () => {
    setIsSetGoalOpen(false);
    fetchGoals();
  };

  const updateAfterDelete = async () => {
    setGoals((prevGoals) =>
      prevGoals.filter((goal: IGoal) => goal._id !== selectedGoal?._id)
    );
  };
  const handleViewChange = (view: "tasks" | "journals") => {
    if (view === "tasks") {
      setShowTasks(true);
      setShowJournals(false);
    } else if (view === "journals") {
      setShowJournals(true);
      setShowTasks(false);
    }
  };

  return (
    <>
      <div
        className={`main-container m-auto w-full px-4 sm:px-6 md:px-8 lg:max-w-5xl xl:max-w-6xl 2xl:max-w-7xl ${
          isSetGoalOpen ? "opacity-20" : ""
        }`}
      >
        <nav className="fixed top-0 left-0 right-0 p-3 sm:p-4 bg-gray-900 z-40">
          <div className="m-auto w-full px-4 sm:px-6 md:px-8 lg:max-w-5xl xl:max-w-6xl 2xl:max-w-7xl">
            <h2 className="text-xl sm:text-2xl font-bold">
              Day<span className="text-green-500">Tiles</span>
            </h2>
          </div>
        </nav>
        <div className="content flex flex-col lg:flex-row justify-between pt-16 sm:pt-20 p-3 sm:p-4 gap-4 sm:gap-6 lg:gap-8">
          {showJournals && <JournalList />}
          {showTasks && (
            <div className="flex flex-col gap-y-2 sm:gap-y-3 flex-1 min-w-0">
              {loading && (
                <p className="text-lg sm:text-xl text-gray-300 font-semibold">
                  Loading Tasks...
                </p>
              )}
              {goals.length === 0 && !loading && (
                <p className="text-lg sm:text-xl text-gray-300 font-semibold">
                  No goals set. Please add a goal.
                </p>
              )}
              {!loading &&
                goals.map((goal: IGoal) => (
                  <ul className="gap-y-2 sm:gap-y-3" key={goal._id}>
                    <li
                      className="relative text-xs sm:text-sm text-black px-2 py-1 sm:px-3 sm:py-1 bg-yellow-500 rounded-lg"
                      onClick={() =>
                        setSelectedGoal((prev) => (prev ? null : goal))
                      }
                      onMouseOver={() => setSelectedGoal(goal)}
                      onMouseLeave={() => setSelectedGoal(null)}
                    >
                      Goal:{" "}
                      <span className="font-semibold cursor-default">
                        {goal.title}
                      </span>
                      {selectedGoal && selectedGoal._id === goal._id && (
                        <GoalDetailsModal
                          goal={selectedGoal}
                          setSelectedGoal={handleSelectedGoal}
                          updateGoals={updateAfterDelete}
                        />
                      )}
                    </li>
                    {goal.tasks.map((task: ITask) => (
                      <li
                        key={task._id}
                        onClick={() =>
                          handleCheck(
                            goal._id,
                            task._id || "",
                            !task.isCompleted
                          )
                        }
                        className="flex items-center gap-x-2 sm:gap-x-3 px-2 py-1 sm:px-3 sm:py-2 bg-[#1f1f1f] cursor-pointer"
                      >
                        <input
                          className="size-4 sm:size-5 shrink-0 cursor-pointer"
                          type="checkbox"
                          name={task.title}
                          value={task.title}
                          checked={task.isCompleted === true}
                          id=""
                          readOnly
                        />
                        <p
                          className={`text-sm sm:text-base ${
                            task.isCompleted ? "line-through text-gray-500" : ""
                          } cursor-default wrap-break-word`}
                        >
                          {task.title}
                        </p>
                      </li>
                    ))}
                  </ul>
                ))}
            </div>
          )}
          <div
            className="
    buttons
    flex flex-col sm:flex-row lg:flex-col
    items-stretch sm:items-center lg:items-start
    gap-2 sm:gap-3 lg:gap-4
    pt-4 lg:pt-0
    border-t-2 lg:border-t-0 lg:border-l-2 border-gray-400
    lg:pl-6 xl:pl-8
  "
          >
            <button
              className="
      flex items-center justify-start lg:justify-start
      gap-x-2 px-3 py-2 sm:px-4 sm:py-2
      border border-white rounded-lg
      w-full sm:w-auto lg:w-full
      text-sm sm:text-base font-semibold
      transition-all duration-200 active:scale-95 hover:bg-white hover:text-black
    "
              onClick={() => handleViewChange("tasks")}
            >
              <LayoutList size={15} />
              <span className="text-start">My Tasks</span>
            </button>

            <button
              className="
      flex items-center justify-start lg:justify-start
      gap-x-2 px-3 py-2 sm:px-4 sm:py-2
      border border-white rounded-lg
      w-full sm:w-auto lg:w-full
      text-sm sm:text-base font-semibold
      transition-all duration-200 active:scale-95 hover:bg-white hover:text-black
    "
              onClick={() => handleViewChange("journals")}
            >
              <Notebook size={15} />
              <span className="text-start">My Journals</span>
            </button>

            <button
              className="
      flex items-center justify-start lg:justify-start
      gap-x-2 px-3 py-2 sm:px-4 sm:py-2
      border border-white rounded-lg
      w-full sm:w-auto lg:w-full
      text-sm sm:text-base font-semibold
      transition-all duration-200 active:scale-95 hover:bg-white hover:text-black
    "
            >
              <Flag size={15} />
              <span className="text-start">My Goals</span>
            </button>

            <button
              className={`
      flex items-center justify-start lg:justify-start
      gap-x-2 px-3 py-2 sm:px-4 sm:py-2
      border border-white rounded-lg
      w-full sm:w-auto lg:w-full
      text-sm sm:text-base font-semibold
      transition-all duration-200 active:scale-95 hover:bg-white hover:text-black
      ${
        goals.length === 0 && !loading
          ? "animate-pulse bg-white text-black"
          : ""
      }
    `}
              onClick={() => setIsSetGoalOpen(true)}
            >
              <CirclePlus size={15} />
              <span className="text-start">Set New Goal</span>
            </button>
          </div>
        </div>
      </div>

      {isSetGoalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-opacity-50 pointer-events-auto"></div>
          <SetGoalModal closeModal={handleSetGoalModalClose} />
        </div>
      )}
    </>
  );
}

export default Home;
