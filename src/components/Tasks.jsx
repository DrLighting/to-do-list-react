import { ChevronRightIcon, Trash2Icon } from "lucide-react";
import { useNavigate } from "react-router-dom";

function Tasks({ tasks, ontaskClick, onDeleteClick }) {
  const navigate = useNavigate();

  function onDetailsClick(task) {
    const query = new URLSearchParams();
    query.set("title", task.title);
    query.set("description", task.despription);
    navigate(`/task?${query.toString()}`);
  }

  return (
    <ul className="space-y-4 p-6 bg-slate-400 rounded-md shadow">
      {tasks.map((task) => (
        <li key={task.id} className="flex gap-2">
          <button
            onClick={() => ontaskClick(task.id)}
            className={`bg-cyan-500 text-white w-full  p-2 rounded-md text-left ${
              task.isDone && "line-through"
            }`}
          >
            {task.title}
          </button>
          <button
            onClick={() => onDetailsClick(task)}
            className="bg-cyan-500  text-white   p-2 rounded-md"
          >
            <ChevronRightIcon />
          </button>
          <button
            onClick={() => onDeleteClick(task.id)}
            className="bg-cyan-500  text-white   p-2 rounded-md"
          >
            <Trash2Icon />
          </button>
        </li>
      ))}
    </ul>
  );
}

export default Tasks;
