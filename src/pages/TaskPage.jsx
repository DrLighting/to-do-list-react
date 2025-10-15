import { ChevronLeftIcon } from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";

function TaskPage() {
  const navigate = useNavigate();

  const [searchParams] = useSearchParams();
  const title = searchParams.get("title");
  const descrip = searchParams.get("description");

  return (
    <div className="w-screen h-screen bg-cyan-800 p-6 flex justify-center">
      <div className="w-[500px] space-y-4">
        <div className="flex justify-center relative mb-6">
          <button
            onClick={() => navigate(-1)}
            className="absolute left-0 top-0 bottom-0 text-slate-100"
          >
            <ChevronLeftIcon />
          </button>
          <h1 className="text-red-600 text-4xl flex justify-center">
            Detalhes da Tarefa
          </h1>
        </div>
        <div className="bg-cyan-500   p-2 rounded-md text-left">
          <h1 className="text-shadow-white text-xl">{title}</h1>
          <p className="text-white w-full">{descrip}</p>
        </div>
      </div>
    </div>
  );
}

export default TaskPage;
