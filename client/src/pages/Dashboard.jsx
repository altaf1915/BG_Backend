import React from "react";
import { Download, Images, KeyRound, Sparkles, Zap } from "lucide-react";
import { useEffect, useState } from "react";
import api from "../api/http.js";
import PageHeader from "../components/PageHeader.jsx";
import { useAuth } from "../state/AuthContext.jsx";

export default function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState({ totalImages: 0, downloads: 0 });

  useEffect(() => {
    api.get("/image/history?limit=4").then(({ data }) => {
      setStats({ totalImages: data.total, downloads: data.images.filter((item) => item.downloads > 0).length });
    }).catch(() => {});
  }, []);

  const cards = [
    { label: "Total Images Processed", value: stats.totalImages, icon: Images },
    { label: "Downloads", value: stats.downloads, icon: Download },
    { label: "Credits", value: user?.credits ?? 0, icon: Zap },
    { label: "API Access", value: user?.apiKey ? "Active" : "Ready", icon: KeyRound }
  ];

  return (
    <div>
      <PageHeader eyebrow="Dashboard" title={`Good to see you, ${user?.name?.split(" ")[0] || "Creator"}`} subtitle="Track your background removals, downloads, credits, and developer access." />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {cards.map(({ label, value, icon: Icon }) => (
          <div key={label} className="glass rounded-3xl p-6">
            <Icon className="mb-5 text-fuchsia-200" />
            <p className="text-sm text-slate-300">{label}</p>
            <p className="mt-2 text-3xl font-black">{value}</p>
          </div>
        ))}
      </div>
      <section className="glass mt-5 rounded-3xl p-6">
        <div className="flex items-center gap-3">
          <Sparkles className="text-fuchsia-200" />
          <h2 className="text-2xl font-black">Premium Features</h2>
        </div>
        <div className="mt-5 grid gap-3 md:grid-cols-3">
          {["AI Image Enhancer", "Bulk Background Removal", "Developer API Keys"].map((item) => (
            <div key={item} className="rounded-2xl bg-white/10 p-5 font-semibold">
              {item}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
