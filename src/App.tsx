// src/App.tsx
import { Toaster } from "sonner";

import AddTodoForm from "./components/AddTodoForm";
import TodoList from "./components/TodoList";
import SearchForm from "./components/SearchForm";
import { useTodos } from "./hook/useTodos";

export default function App() {
  const { todos, loading, addTodo, updateTodo, deleteTodo } = useTodos();

  return (
    <div className="max-w-3xl mx-auto p-6">
      <Toaster position="top-right" richColors />

      <h1 className="text-4xl font-extrabold underline mb-6">
        Todo App (Refactored)
      </h1>

      <SearchForm />
      <AddTodoForm onAdd={addTodo} />

      {loading && <p>Loading todos...</p>}
      <TodoList todos={todos} onUpdate={updateTodo} onDelete={deleteTodo} />
    </div>
  );
}
