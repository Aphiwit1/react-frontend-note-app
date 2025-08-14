import { useEffect, useState } from "react";
import axios from "axios";

interface Todo {
  id: number;
  title: string;
  content: string;
  completed: boolean;
}

export default function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [newTitle, setNewTitle] = useState("");
  const [newContent, setNewContent] = useState("");
  const [editId, setEditId] = useState<number | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editContent, setEditContent] = useState("");

  const [searchTitle, setSearchTitle] = useState("");
  const [searchContent, setSearchContent] = useState("");

  // Modal state
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteId, setDeleteId] = useState<number | null>(null);

  const API_BASE_URL = "http://localhost:8080/api";

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async (searchTitle?: string, searchContent?: string) => {
    try {
      const params: any = {};
      if (searchTitle) params.title = searchTitle;
      if (searchContent) params.content = searchContent;

      const res = await axios.get<Todo[]>(`${API_BASE_URL}/notes`, { params });
      setTodos(res.data);
    } catch (err) {
      console.error("fetchTodos error:", err);
    }
  };

  const addTodo = async () => {
    if (!newTitle.trim() || !newContent.trim()) return;
    try {
      const res = await axios.post<Todo>(`${API_BASE_URL}/notes`, {
        title: newTitle,
        content: newContent,
      });
      setTodos([...todos, res.data]);
      setNewTitle("");
      setNewContent("");
    } catch (err) {
      console.error("addTodo error:", err);
    }
  };

  const startEdit = (todo: Todo) => {
    setEditId(todo.id);
    setEditTitle(todo.title);
    setEditContent(todo.content);
  };

  const saveEdit = async () => {
    if (!editId || !editTitle.trim() || !editContent.trim()) return;
    try {
      const res = await axios.put<Todo>(`${API_BASE_URL}/notes/${editId}`, {
        title: editTitle,
        content: editContent,
      });
      setTodos(todos.map((t) => (t.id === editId ? res.data : t)));
      setEditId(null);
      setEditTitle("");
      setEditContent("");
    } catch (err) {
      console.error("saveEdit error:", err);
    }
  };

  const confirmDelete = (id: number) => {
    setDeleteId(id);
    setShowDeleteModal(true);
  };

  const deleteTodo = async () => {
    if (!deleteId) return;
    try {
      await axios.delete(`${API_BASE_URL}/notes/${deleteId}`);
      setTodos(todos.filter((todo) => todo.id !== deleteId));
    } catch (err) {
      console.error("deleteTodo error:", err);
    } finally {
      setShowDeleteModal(false);
      setDeleteId(null);
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-4xl font-extrabold underline mb-6">
        Todo App (React + Vite + Go Gin)
      </h1>
      <div className="flex gap-3 mb-6">
        <input
          type="text"
          placeholder="Search Title"
          value={searchTitle}
          onChange={(e) => setSearchTitle(e.target.value)}
          className="flex-1 border border-gray-300 rounded px-3 py-2"
        />
        <input
          type="text"
          placeholder="Search Content"
          value={searchContent}
          onChange={(e) => setSearchContent(e.target.value)}
          className="flex-1 border border-gray-300 rounded px-3 py-2"
        />
        <button
          onClick={() => fetchTodos(searchTitle, searchContent)}
          className="bg-blue-600 text-white px-5 rounded hover:bg-blue-700 transition"
        >
          Search
        </button>
      </div>
      {/* Add New */}
      <div className="flex gap-3 mb-6">
        <input
          type="text"
          placeholder="Title"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          className="flex-1 border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <input
          type="text"
          placeholder="Content"
          value={newContent}
          onChange={(e) => setNewContent(e.target.value)}
          className="flex-1 border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <button
          onClick={addTodo}
          className="bg-indigo-600 text-white px-5 rounded hover:bg-indigo-700 transition"
        >
          Add
        </button>
      </div>
      {/* Todo List */}
      <ul>
        {todos.map((todo) => (
          <li
            key={todo.id}
            className="mb-4 p-4 border border-gray-300 rounded shadow-sm flex items-center justify-between"
          >
            {editId === todo.id ? (
              <div className="flex gap-3 flex-1">
                <input
                  type="text"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  className="flex-1 border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <input
                  type="text"
                  value={editContent}
                  onChange={(e) => setEditContent(e.target.value)}
                  className="flex-1 border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            ) : (
              <div className="flex-1">
                <strong className="text-lg">{todo.title}</strong> -{" "}
                <span>{todo.content}</span>
              </div>
            )}

            <div className="ml-4 flex gap-2">
              {editId === todo.id ? (
                <>
                  <button
                    onClick={saveEdit}
                    className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700 transition"
                  >
                    Save
                  </button>
                  <button
                    onClick={() => setEditId(null)}
                    className="bg-gray-400 text-white px-3 py-1 rounded hover:bg-gray-500 transition"
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => startEdit(todo)}
                    className="bg-yellow-400 text-white px-3 py-1 rounded hover:bg-yellow-500 transition"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => confirmDelete(todo.id)}
                    className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 transition"
                  >
                    Delete
                  </button>
                </>
              )}
            </div>
          </li>
        ))}
      </ul>
      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white rounded p-6 w-80 shadow-lg">
            <h3 className="text-xl font-semibold mb-4">Confirm Delete</h3>
            <p className="mb-6">Are you sure you want to delete this note?</p>
            <div className="flex justify-end gap-3">
              <button
                onClick={deleteTodo}
                className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition"
              >
                Yes
              </button>
              <button
                onClick={() => setShowDeleteModal(false)}
                className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500 transition"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
