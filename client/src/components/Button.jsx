import React from "react";
export default function Button({ children, className = "", variant = "primary", ...props }) {
  const styles = {
    primary: "bg-gradient-to-r from-primary-600 to-accent-pink text-white shadow-glow",
    secondary: "glass text-white hover:bg-white/15",
    subtle: "bg-white/10 text-white hover:bg-white/15",
    danger: "bg-rose-500/90 text-white hover:bg-rose-500"
  };
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition duration-200 disabled:cursor-not-allowed disabled:opacity-60 ${styles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
