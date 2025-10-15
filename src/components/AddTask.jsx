import { useState } from "react";

// eslint-disable-next-line react/prop-types
function AddTask({ onAddButton }) {
  const [title, setTitle] = useState("");
  const [descrip, setDescrip] = useState("");

  return (
    <div className="space-y-4 p-6 bg-slate-400 rounded-md shadow flex flex-col">
      <input
        type="text"
        placeholder="Digite o nome da sua tarefa"
        className="bg-slate-50 border border-slate-300 outline-slate-400 px-4 py-2 rounded-md font-medium"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
      />
      <input
        type="text"
        placeholder="Digite a descrição da sua tarefa"
        className="bg-slate-50 border border-slate-300 outline-slate-400 px-4 py-2 rounded-md font-medium"
        value={descrip}
        onChange={(event) => setDescrip(event.target.value)}
      />
      <button
        onClick={() => {
          if (!title.trim() || !descrip.trim()) {
            return alert("Preencha o título e a descrição da tarefa");
          }
          onAddButton(title, descrip);
          setTitle("");
          setDescrip("");
        }}
        className="bg-cyan-600 text-white px-4 py-2 rounded-md font-medium "
      >
        Adicionar
      </button>
    </div>
  );
}

export default AddTask;
