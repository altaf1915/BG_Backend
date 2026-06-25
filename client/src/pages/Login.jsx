import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Chrome, Mail, LockKeyhole } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";
import AuthCard from "../components/AuthCard.jsx";
import Button from "../components/Button.jsx";
import { useAuth } from "../state/AuthContext.jsx";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "", remember: true });
  const [loading, setLoading] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setLoading(true);
    try {
      await login(form);
      navigate("/dashboard");
    } catch (error) {
      toast.error(error.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthCard title="Welcome back" subtitle="Sign in to continue removing backgrounds." footerText="New here?" footerLink="/register" footerLabel="Create account">
      <form onSubmit={submit} className="grid gap-4">
        <label className="grid gap-2 text-sm font-semibold text-slate-200">
          Email
          <span className="flex items-center gap-3 rounded-2xl bg-white/10 px-4 py-3">
            <Mail size={18} />
            <input className="w-full bg-transparent outline-none" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </span>
        </label>
        <label className="grid gap-2 text-sm font-semibold text-slate-200">
          Password
          <span className="flex items-center gap-3 rounded-2xl bg-white/10 px-4 py-3">
            <LockKeyhole size={18} />
            <input className="w-full bg-transparent outline-none" type="password" required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
          </span>
        </label>
        <div className="flex items-center justify-between text-sm text-slate-300">
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={form.remember} onChange={(e) => setForm({ ...form, remember: e.target.checked })} />
            Remember Me
          </label>
          <Link to="/login" className="text-fuchsia-300">Forgot Password</Link>
        </div>
        <Button disabled={loading}>{loading ? "Signing in..." : "Login"}</Button>
        <Button type="button" variant="secondary">
          <Chrome size={18} />
          Continue with Google
        </Button>
      </form>
    </AuthCard>
  );
}
