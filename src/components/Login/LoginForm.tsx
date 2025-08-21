import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      // ❌ DON'T pass a full URL here; use the relative path
      console.log("email:", email, "password:", password);
      const res = await api.post("/login", { username: email, password });

      console.log("Login response:", res);

      // Adjust key name if your backend returns something else
      const token = res.data?.token;
      if (!token) throw new Error("Token not found in response");

      localStorage.setItem("token", token);
      navigate("/");
    } catch (err: any) {
      console.error(err);
      const msg =
        err?.response?.data?.message ||
        err?.message ||
        "Login failed. Please try again.";
      alert(msg);
    }
  };

  return (
    <div className="bg-yemax-w-md mx-auto mt-20 p-6 border rounded-lg shadow">
      <h1 className="text-2xl font-bold mb-4">Login</h1>

      <input
        type="email"
        placeholder="Email"
        className="border p-2 w-full mb-3"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        autoComplete="email"
      />

      <input
        type="password"
        placeholder="Password"
        className="border p-2 w-full mb-3"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        autoComplete="current-password"
      />

      <button
        onClick={handleLogin}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Login
      </button>
    </div>
  );
}
