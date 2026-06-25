import React from "react";
import { Trash2, Users, WandSparkles } from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../api/http.js";
import Button from "../components/Button.jsx";
import PageHeader from "../components/PageHeader.jsx";

export default function AdminDashboard() {
  const [stats, setStats] = useState({ users: 0, images: 0 });
  const [users, setUsers] = useState([]);

  const load = async () => {
    const [statsResponse, usersResponse] = await Promise.all([api.get("/admin/stats"), api.get("/admin/users")]);
    setStats(statsResponse.data);
    setUsers(usersResponse.data.users);
  };

  useEffect(() => {
    load();
  }, []);

  const deleteUser = async (id) => {
    await api.delete(`/admin/user/${id}`);
    toast.success("User deleted");
    load();
  };

  return (
    <div>
      <PageHeader eyebrow="Admin" title="Admin dashboard" subtitle="Admin login required. Manage users and platform totals." />
      <div className="mb-5 grid gap-4 md:grid-cols-2">
        <div className="glass rounded-3xl p-6"><Users className="mb-4 text-fuchsia-200" /><p className="text-slate-300">Total Users</p><p className="text-4xl font-black">{stats.users}</p></div>
        <div className="glass rounded-3xl p-6"><WandSparkles className="mb-4 text-fuchsia-200" /><p className="text-slate-300">Total Images Processed</p><p className="text-4xl font-black">{stats.images}</p></div>
      </div>
      <section className="glass rounded-3xl p-5">
        <h2 className="mb-4 text-xl font-black">Manage Users</h2>
        <div className="grid gap-3">
          {users.map((user) => (
            <div key={user._id} className="flex flex-col justify-between gap-3 rounded-2xl bg-white/10 p-4 md:flex-row md:items-center">
              <div>
                <p className="font-bold">{user.name}</p>
                <p className="text-sm text-slate-300">{user.email} · {user.role} · {user.credits} credits</p>
              </div>
              <Button variant="danger" onClick={() => deleteUser(user._id)}><Trash2 size={17} /> Delete</Button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
