import { useState } from "react";
import { apiRequest } from "../../config/api";

export default function Login({ setIsAuthenticated, setUser }) {
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const login = async (event) => {
    event.preventDefault(); setLoading(true);
    try {
      const data = await apiRequest("/api/auth/login", { method: "POST", body: JSON.stringify(form) });
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      setUser(data.user); setIsAuthenticated(true);
    } catch (error) { alert(error.message || "Login failed"); }
    finally { setLoading(false); }
  };
  return <form onSubmit={login} style={{ display: "grid", gap: 10 }}>
    <input type="email" value={form.email} placeholder="Email" required onChange={(e) => setForm({ ...form, email: e.target.value })} />
    <input type="password" value={form.password} placeholder="Password" required onChange={(e) => setForm({ ...form, password: e.target.value })} />
    <button type="submit" disabled={loading}>{loading ? "Logging in..." : "Login"}</button>
  </form>;
}
