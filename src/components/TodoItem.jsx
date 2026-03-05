function TodoItem({ todo, deleteTodo, toggleTodo }) {

  return (
    <div className="flex justify-between items-center border p-3 rounded">

      <span
        className={`cursor-pointer ${
          todo.completed ? "line-through text-gray-400" : ""
        }`}
        onClick={() => toggleTodo(todo.id)}
      >
        {todo.text}
      </span>

      <button
        onClick={() => deleteTodo(todo.id)}
        className="bg-red-500 text-white px-2 py-1 rounded"
      >
        Sil
      </button>

    </div>
  );
}

export default TodoItem;