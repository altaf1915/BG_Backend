import React from "react";
import { Link, NavLink } from "react-router-dom";
import { Moon, Sparkles, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import Button from "./Button.jsx";
import { useAuth } from "../state/AuthContext.jsx";

export default function Navbar() {
  const { user } = useAuth();
  const [dark, setDark] = useState(true);

  useEffect(() => {
    document.documentElement.classList.toggle("light", !dark);
  }, [dark]);

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 py-4">
      <nav className="glass mx-auto flex max-w-7xl items-center justify-between rounded-2xl px-4 py-3">
        <Link to="/" className="flex items-center gap-2 text-lg font-black tracking-tight">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-primary-500 to-accent-pink">
            <Sparkles size={20} />
          </span>
          RemoveBG Pro
        </Link>
        <div className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
          {["Features", "How it Works", "FAQ"].map((item) => (
            <a key={item} href={`/#${item.toLowerCase().replaceAll(" ", "-")}`} className="hover:text-white">
              {item}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button
            aria-label="Toggle theme"
            onClick={() => setDark((value) => !value)}
            className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 text-white transition hover:bg-white/15"
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          {user ? (
            <NavLink to="/dashboard">
              <Button className="px-4 py-2">Dashboard</Button>
            </NavLink>
          ) : (
            <NavLink to="/login">
              <Button className="px-4 py-2">Login</Button>
            </NavLink>
          )}
        </div>
      </nav>
    </header>
  );
}
