import React from "react";
import { useNavigate } from "react-router-dom";
import { Mail, LockKeyhole, UserRound } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";
import AuthCard from "../components/AuthCard.jsx";
import Button from "../components/Button.jsx";
import { useAuth } from "../state/AuthContext.jsx";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirmPassword: "" });
  const [loading, setLoading] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    if (form.password.length < 8) return toast.error("Password must be at least 8 characters");
    if (form.password !== form.confirmPassword) return toast.error("Passwords do not match");
    setLoading(true);
    try {
      await register(form);
      navigate("/dashboard");
    } catch (error) {
      toast.error(error.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  const field = (key, label, Icon, type = "text") => (
    <label className="grid gap-2 text-sm font-semibold text-slate-200">
      {label}
      <span className="flex items-center gap-3 rounded-2xl bg-white/10 px-4 py-3">
        <Icon size={18} />
        <input className="w-full bg-transparent outline-none" type={type} required value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
      </span>
    </label>
  );

  return (
    <AuthCard title="Create account" subtitle="Start with free credits and a private dashboard." footerText="Already have an account?" footerLink="/login" footerLabel="Login">
      <form onSubmit={submit} className="grid gap-4">
        {field("name", "Full Name", UserRound)}
        {field("email", "Email", Mail, "email")}
        {field("password", "Password", LockKeyhole, "password")}
        {field("confirmPassword", "Confirm Password", LockKeyhole, "password")}
        <Button disabled={loading}>{loading ? "Creating..." : "Register"}</Button>
      </form>
    </AuthCard>
  );
}
