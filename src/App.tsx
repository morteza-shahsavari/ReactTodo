import React, { useState } from "react";
import "./App.css";
import { useTodo } from "./store/useToDo";
import { v4 as uuidv4 } from "uuid";
import { FaEdit, FaTrash } from "react-icons/fa";

function App() {
  const { todo, setTodo, removeTodo, editTodo, clearTodo } = useTodo();
  const [title, setTitle] = useState("");
  const [isEditing, setIsEditing] = useState(false);
 const [editId, setEditId] = useState<string | null>(null);

const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;

    if (isEditing && editId) {
      editTodo(editId!, trimmed);
      setIsEditing(false);
      setEditId(null);
    } else {
      setTodo({ id: uuidv4(), title: trimmed });
    }

    setTitle("");
  };

  return (
    <>
      <div className="flex justify-center items-center">
        <div className="grocery-bud flex flex-col justify-center bg-white text-[#063251] p-8 rounded-lg gap-6 min-h-60">
          <div className="flex justify-center">
            <h1 className="text-[28px] leading-1 tracking-[4px] capitalize font-bold pb-6">
              grocery bud
            </h1>
          </div>
          <form onSubmit={handleSubmit} className="flex">
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="bg-[#f1f5f8] pl-3.5 rounded-l-md py-1 pr-1 min-w-[416px] outline-none"
              type="text"
              placeholder="e.g. bread"
            />
            <button
              type="submit"
              className="cursor-pointer bg-[#a5d5f8] p-1 rounded-r-md"
            >
              {isEditing ? "edit" : "submit"}
            </button>
          </form>

          <ul className="flex flex-col">
            {todo.map((item) => (
              <li
                key={item.id}
                className="flex justify-between items-center px-2 text-[#063251] hover:bg-[#f1f5f8] rounded-md py-1 transition-all"
              >
                <span className="capitalize tracking-wide">{item.title}</span>
                <div className="flex gap-3">
                  <button
                    className="text-green-500 hover:text-green-700 transition-all"
                    title="Edit item"
                    onClick={() => {
                      setTitle(item.title);
                      setIsEditing(true);
                      setEditId(item.id);
                    }}
                  >
                    <FaEdit />
                  </button>
                  <button
                    className="text-red-500 hover:text-red-700 transition-all"
                    title="Delete item"
                    onClick={() => removeTodo(item.id)}
                  >
                    <FaTrash />
                  </button>
                </div>
              </li>
            ))}
          </ul>

          {todo.length > 0 && (
            <div className="flex justify-center pt-3">
              <button
                onClick={clearTodo}
                className="text-[#e66b6b] text-center tracking-[2px] capitalize hover:text-red-600 transition-all duration-300"
              >
                clear items
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default App;
