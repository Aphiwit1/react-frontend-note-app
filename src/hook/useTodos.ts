// src/hooks/useTodos.ts
import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "sonner";

// กำหนด type ของข้อมูล Note
interface Todo {
  id: number;
  title: string;
  content: string;
  completed: boolean;
}

const API_BASE_URL = "http://localhost:8080/api";

// ฟังก์ชันช่วยจัดการ Error
const getErrMsg = (err: unknown) =>
  axios.isAxiosError(err)
    ? err.response?.data?.message || err.message
    : "Unexpected error";

// Custom Hook สำหรับจัดการ Logic ของ Todo ทั้งหมด
export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchParams, setSearchParams] = useState({ title: "", content: "" });

  // ดึงข้อมูลทั้งหมดเมื่อ Component โหลดครั้งแรก
  useEffect(() => {
    fetchTodos().catch(() => {});
  }, []);

  // ฟังก์ชันสำหรับค้นหาและดึงข้อมูล
  const fetchTodos = async () => {
    setLoading(true);
    try {
      const res = await axios.get<Todo[]>(`${API_BASE_URL}/notes`, {
        params: searchParams,
      });
      setTodos(res.data);
    } catch (err) {
      console.error("fetchTodos error:", err);
      toast.error(`Search failed: ${getErrMsg(err)}`);
    } finally {
      setLoading(false);
    }
  };

  const fetchTodosWithToast = async () => {
    await toast.promise(fetchTodos(), {
      loading: "Searching...",
      success: "Loaded results",
      error: (e) => `Search failed: ${getErrMsg(e)}`,
    });
  };

  // ฟังก์ชันสำหรับเพิ่ม Note ใหม่
  const addTodo = async (title: string, content: string) => {
    if (!title.trim() || !content.trim()) {
      toast.warning("Please fill in title & content");
      return;
    }
    try {
      const res = await axios.post<Todo>(`${API_BASE_URL}/notes`, {
        title,
        content,
      });
      setTodos((prev) => [...prev, res.data]);
      toast.success("Note added successfully!");
    } catch (err) {
      console.error("addTodo error:", err);
      toast.error(`Failed to add note: ${getErrMsg(err)}`);
    }
  };

  // ฟังก์ชันสำหรับอัปเดต Note
  const updateTodo = async (id: number, title: string, content: string) => {
    if (!title.trim() || !content.trim()) {
      toast.warning("Please fill in title & content");
      return;
    }
    try {
      const res = await axios.put<Todo>(`${API_BASE_URL}/notes/${id}`, {
        title,
        content,
      });
      setTodos((prev) => prev.map((t) => (t.id === id ? res.data : t)));
      toast.info("Note updated!");
    } catch (err) {
      console.error("updateTodo error:", err);
      toast.error(`Failed to update note: ${getErrMsg(err)}`);
    }
  };

  // ฟังก์ชันสำหรับลบ Note
  const deleteTodo = async (id: number) => {
    try {
      await axios.delete(`${API_BASE_URL}/notes/${id}`);
      setTodos((prev) => prev.filter((todo) => todo.id !== id));
      toast.warning("Note deleted.");
    } catch (err) {
      console.error("deleteTodo error:", err);
      toast.error(`Failed to delete note: ${getErrMsg(err)}`);
    }
  };

  // คืนค่าที่ Component หลักต้องใช้
  return {
    todos,
    loading,
    searchParams,
    setSearchParams,
    fetchTodosWithToast,
    addTodo,
    updateTodo,
    deleteTodo,
  };
}
