import React from "react";
import { Link } from "react-router-dom";
import { Sparkles } from "lucide-react";

export default function AuthCard({ title, subtitle, children, footerText, footerLink, footerLabel }) {
  return (
    <main className="premium-bg flex min-h-screen items-center justify-center px-4 py-24">
      <section className="glass w-full max-w-md rounded-3xl p-7">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-primary-500 to-accent-pink shadow-glow">
            <Sparkles />
          </div>
          <h1 className="text-3xl font-black">{title}</h1>
          <p className="mt-2 text-sm text-slate-300">{subtitle}</p>
        </div>
        {children}
        <p className="mt-6 text-center text-sm text-slate-300">
          {footerText}{" "}
          <Link to={footerLink} className="font-semibold text-fuchsia-300">
            {footerLabel}
          </Link>
        </p>
      </section>
    </main>
  );
}
