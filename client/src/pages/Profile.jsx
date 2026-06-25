import React from "react";
import { Camera, LockKeyhole, Mail, UserRound } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";
import api from "../api/http.js";
import Button from "../components/Button.jsx";
import PageHeader from "../components/PageHeader.jsx";
import { useAuth } from "../state/AuthContext.jsx";

export default function Profile() {
  const { user, refreshProfile } = useAuth();
  const [form, setForm] = useState({ name: user?.name || "", email: user?.email || "", password: "", profileImage: "" });

  const save = async (event) => {
    event.preventDefault();
    await api.put("/auth/profile", form);
    await refreshProfile();
    toast.success("Profile updated");
  };

  const uploadPhoto = (event) => {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setForm({ ...form, profileImage: reader.result });
    reader.readAsDataURL(file);
  };

  const input = (key, label, Icon, type = "text") => (
    <label className="grid gap-2 text-sm font-semibold text-slate-200">
      {label}
      <span className="flex items-center gap-3 rounded-2xl bg-white/10 px-4 py-3">
        <Icon size={18} />
        <input className="w-full bg-transparent outline-none" type={type} value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
      </span>
    </label>
  );

  return (
    <div>
      <PageHeader eyebrow="Profile" title="Account settings" subtitle="Update your name, email, profile photo, and password." />
      <form onSubmit={save} className="glass max-w-2xl rounded-3xl p-6">
        <div className="mb-6 flex items-center gap-4">
          <img src={form.profileImage || user?.profileImage || "https://api.dicebear.com/9.x/initials/svg?seed=RemoveBG"} alt="Profile" className="h-20 w-20 rounded-3xl object-cover" />
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-white/10 px-4 py-3 text-sm font-semibold">
            <Camera size={18} />
            Upload Profile Photo
            <input hidden type="file" accept="image/*" onChange={uploadPhoto} />
          </label>
        </div>
        <div className="grid gap-4">
          {input("name", "Update Name", UserRound)}
          {input("email", "Update Email", Mail, "email")}
          {input("password", "Change Password", LockKeyhole, "password")}
          <Button>Save Changes</Button>
        </div>
      </form>
    </div>
  );
}
