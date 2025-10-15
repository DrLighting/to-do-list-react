import { useState } from "react";
import AddTask from "./components/AddTask";
import Tasks from "./components/Tasks";
function App() {
  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "Estudar React",
      despription: "Estudar Inicio do curso de React",
      isDone: false,
    },
    {
      id: 2,
      title: "Estudar django",
      despription: "Estudar Inicio do curso de django",
      isDone: false,
    },
  ]);

  function ontaskClick(tasksId) {
    const newTeask = tasks.map((task) => {
      if (task.id == tasksId) {
        return { ...task, isDone: !task.isDone };
      }

      return task;
    });

    setTasks(newTeask);
  }
  function onDeleteClick(tasksId) {
    const newTeask = tasks.filter((task) => task.id != tasksId);

    setTasks(newTeask);
  }
  function onAddButton(title, descrip) {
    const newTasks = {
      id: tasks.length + 1,
      title: title,
      description: descrip,
      isDone: false,
    };
    setTasks([...tasks, newTasks]);
  }

  return (
    <div className="w-screen h-screen bg-cyan-800 flex justify-center p-11">
      <div className="w-[500px] space-y-4">
        <h1 className="text-red-600 text-4xl flex justify-center">
          Gerenciador de Tarefas
        </h1>
        <AddTask onAddButton={onAddButton} />
        <Tasks
          tasks={tasks}
          ontaskClick={ontaskClick}
          onDeleteClick={onDeleteClick}
        />
      </div>
    </div>
  );
}

export default App;
