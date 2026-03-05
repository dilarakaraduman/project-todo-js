import { useState } from "react";

function TodoForm({ addTodo }) {

  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!text) return;

    addTodo(text);
    setText("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">

      <input
        type="text"
        className="border p-2 rounded w-full"
        placeholder="Yeni görev ekle"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button
        className="bg-blue-500 text-white px-4 rounded"
      >
        Ekle
      </button>

    </form>
  );
}

export default TodoForm;