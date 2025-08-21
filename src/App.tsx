import { Toaster } from "sonner";
import { useNavigate } from "react-router-dom";

import AddTodoForm from "./components/AddTodoForm";
import TodoList from "./components/TodoList";
import SearchForm from "./components/SearchForm";
import { useTodos } from "./hook/useTodos";

export default function App() {
  const { todos, loading, addTodo, updateTodo, deleteTodo } = useTodos();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token"); // ลบ token ออก
    navigate("/login"); // ส่งไปหน้า login
  };

  return (
    <section className="flex justify-center items-center w-full min-h-screen">
      <div className="w-fit mx-auto p-6">
        <Toaster position="top-right" richColors />

        <div className="flex justify-between items-center mb-6">
          <h1 className="text-4xl font-extrabold underline">
            Todo App (Refactored)
          </h1>
          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-3 py-1 rounded"
          >
            Logout
          </button>
        </div>

        <SearchForm />
        <AddTodoForm onAdd={addTodo} />

        {loading && <p>Loading todos...</p>}
        <TodoList todos={todos} onUpdate={updateTodo} onDelete={deleteTodo} />
      </div>
    </section>
  );
}
