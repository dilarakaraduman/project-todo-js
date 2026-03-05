import TodoItem from "./TodoItem";

function TodoList({ todos, deleteTodo, toggleTodo }) {

  return (
    <div className="flex flex-col gap-3 mt-4">

      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          deleteTodo={deleteTodo}
          toggleTodo={toggleTodo}
        />
      ))}

    </div>
  );
}

export default TodoList;