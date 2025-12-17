import React, { useState } from "react";
import { AiOutlinePlus, AiOutlineDelete } from "react-icons/ai";
import { useDispatch, useSelector } from "react-redux";
import { addTodo, deleteTodo, toggleTodo } from "../redux/features/todos/todoSlice";

const TodoList = () => {
  const todos = useSelector((state) => state.todos);
  const [text, setText] = useState("");
  const dispatch = useDispatch();

  const handleAddTodo = () => {
    if (text.trim()) {
      dispatch(addTodo(text));
      setText("");
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleAddTodo();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 transition-colors duration-500 p-6">
      <div className="w-full max-w-md bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-6 transition-colors duration-500 flex flex-col">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 text-center mb-6">
          📝 Todo List
        </h1>

        {/* Input Area */}
        <div className="flex gap-3 mb-6">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={handleKeyPress}
            type="text"
            placeholder="Add a new task..."
            className="flex-1 px-4 py-2 rounded-xl border border-gray-300 dark:border-gray-600 text-gray-800 dark:text-gray-200 bg-gray-50 dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-300"
          />
          <button
            onClick={handleAddTodo}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white dark:bg-gray-700 dark:hover:bg-gray-600 transition-colors duration-300"
          >
            <AiOutlinePlus size={20} /> Add
          </button>
        </div>

        {/* Todo Items */}
        <div className="overflow-y-auto max-h-[60vh] space-y-3">
          {todos.length > 0 ? (
            todos.map((todo) => (
              <li
                key={todo.id}
                className={`flex justify-between items-center px-4 py-2 rounded-xl border transition-all cursor-pointer
                  ${todo.completed
                    ? "bg-green-50 border-green-400 dark:bg-green-900 dark:border-green-600 text-gray-400 line-through"
                    : "bg-gray-50 border-gray-200 dark:bg-gray-700 dark:border-gray-600 hover:shadow-sm text-gray-900 dark:text-gray-100"
                  }`}
              >
                <span onClick={() => dispatch(toggleTodo(todo.id))} className="flex-1">
                  {todo.text}
                </span>
                <button
                  className="text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 transition-colors"
                  onClick={() => dispatch(deleteTodo(todo.id))}
                >
                  <AiOutlineDelete size={22} />
                </button>
              </li>
            ))
          ) : (
            <p className="text-gray-500 dark:text-gray-300 text-center">No todos found</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default TodoList;
