import React from "react";
import { NavLink, Outlet } from "react-router-dom";
import { History, ImageUp, LayoutDashboard, LogOut, Shield, UserRound } from "lucide-react";
import { useAuth } from "../state/AuthContext.jsx";

const links = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/dashboard/remove", label: "Remove Background", icon: ImageUp },
  { to: "/dashboard/history", label: "History", icon: History },
  { to: "/dashboard/profile", label: "Profile", icon: UserRound }
];

export default function DashboardLayout() {
  const { user, logout } = useAuth();
  const navLinks = user?.role === "admin" ? [...links, { to: "/dashboard/admin", label: "Admin", icon: Shield }] : links;

  return (
    <main className="premium-bg min-h-screen p-4 text-white lg:p-6">
      <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-[280px_1fr]">
        <aside className="glass rounded-3xl p-4 lg:sticky lg:top-6 lg:h-[calc(100vh-48px)]">
          <div className="mb-7 px-2">
            <p className="text-xl font-black">RemoveBG Pro</p>
            <p className="text-sm text-slate-300">{user?.credits ?? 0} credits available</p>
          </div>
          <nav className="grid gap-2">
            {navLinks.map(({ to, label, icon: Icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                    isActive ? "bg-white text-slate-950" : "text-slate-300 hover:bg-white/10 hover:text-white"
                  }`
                }
              >
                <Icon size={18} />
                {label}
              </NavLink>
            ))}
          </nav>
          <button
            onClick={logout}
            className="mt-6 flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold text-slate-300 transition hover:bg-white/10 hover:text-white"
          >
            <LogOut size={18} />
            Logout
          </button>
        </aside>
        <section className="min-w-0">
          <Outlet />
        </section>
      </div>
    </main>
  );
}
