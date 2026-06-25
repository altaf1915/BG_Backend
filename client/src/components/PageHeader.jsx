import React from "react";
export default function PageHeader({ eyebrow, title, subtitle }) {
  return (
    <div className="mb-6">
      <p className="text-sm font-semibold uppercase tracking-[0.24em] text-fuchsia-200">{eyebrow}</p>
      <h1 className="mt-2 text-3xl font-black md:text-4xl">{title}</h1>
      {subtitle && <p className="mt-2 max-w-2xl text-slate-300">{subtitle}</p>}
    </div>
  );
}
