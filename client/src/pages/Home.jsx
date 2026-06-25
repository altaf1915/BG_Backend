import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, CloudUpload, Download, Gauge, Lock, MousePointer2, Sparkles, Zap } from "lucide-react";
import { motion } from "framer-motion";
import Button from "../components/Button.jsx";
import Navbar from "../components/Navbar.jsx";

const features = [
  { icon: MousePointer2, title: "One Click Removal", text: "Clean transparent cutouts with a workflow built for speed." },
  { icon: Download, title: "HD Downloads", text: "Export transparent PNGs and polished HD-ready images." },
  { icon: Gauge, title: "Fast Processing", text: "remove.bg-powered results with real-time progress feedback." },
  { icon: Lock, title: "Secure Storage", text: "JWT auth, Cloudinary storage, and private processing history." }
];

const faqs = [
  ["Which formats are supported?", "PNG, JPG, JPEG, and WEBP are supported up to the configured upload limit."],
  ["Can I download transparent PNGs?", "Yes. Processed images are saved and can be downloaded from the editor or history."],
  ["Is there an API option?", "The backend includes API key fields so developer access can be extended cleanly."]
];

export default function Home() {
  return (
    <main className="premium-bg min-h-screen overflow-hidden text-white">
      <Navbar />
      <section className="mx-auto grid min-h-screen max-w-7xl items-center gap-12 px-4 pb-20 pt-32 lg:grid-cols-[1.05fr_0.95fr]">
        <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-slate-200">
            <Sparkles size={16} />
            Premium AI background removal
          </div>
          <h1 className="gradient-text text-5xl font-black leading-tight md:text-7xl">
            Remove Backgrounds in Seconds
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            Upload your image and get professional transparent backgrounds instantly.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/dashboard/remove">
              <Button className="w-full sm:w-auto">
                <CloudUpload size={18} />
                Upload Image
              </Button>
            </Link>
            <Link to="/register">
              <Button variant="secondary" className="w-full sm:w-auto">
                Try Free
                <ArrowRight size={18} />
              </Button>
            </Link>
          </div>
        </motion.div>
        <motion.div className="relative" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.1 }}>
          <div className="glass animate-float rounded-[2rem] p-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="overflow-hidden rounded-3xl bg-slate-900">
                <img
                  src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80"
                  alt="Original portrait"
                  className="h-80 w-full object-cover"
                />
              </div>
              <div className="checker grid h-80 place-items-center overflow-hidden rounded-3xl">
                <img
                  src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80"
                  alt="Processed portrait preview"
                  className="h-72 w-56 rounded-b-full object-cover object-top mix-blend-multiply"
                />
              </div>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-3 text-center text-sm">
              {["AI Cutout", "HD PNG", "Cloud Saved"].map((item) => (
                <div key={item} className="rounded-2xl bg-white/10 px-3 py-4 font-semibold">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      <section id="features" className="mx-auto max-w-7xl px-4 py-20">
        <div className="mb-10 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-fuchsia-200">Features</p>
          <h2 className="mt-3 text-4xl font-black">Built for polished creative workflows</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, text }) => (
            <div key={title} className="glass rounded-3xl p-6">
              <Icon className="mb-5 text-fuchsia-200" />
              <h3 className="text-lg font-bold">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-300">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="how-it-works" className="mx-auto max-w-7xl px-4 py-20">
        <div className="grid gap-5 md:grid-cols-3">
          {["Upload", "Process", "Download"].map((step, index) => (
            <div key={step} className="glass rounded-3xl p-7">
              <div className="mb-8 grid h-12 w-12 place-items-center rounded-2xl bg-white text-slate-950 font-black">
                {index + 1}
              </div>
              <h3 className="text-2xl font-black">{step}</h3>
              <p className="mt-3 text-slate-300">A guided, mobile-friendly flow keeps every image moving from raw upload to final asset.</p>
            </div>
          ))}
        </div>
      </section>

      <section id="faq" className="mx-auto max-w-4xl px-4 py-20">
        <h2 className="mb-8 text-center text-4xl font-black">FAQ</h2>
        <div className="grid gap-4">
          {faqs.map(([question, answer]) => (
            <details key={question} className="glass rounded-2xl p-5">
              <summary className="cursor-pointer font-bold">{question}</summary>
              <p className="mt-3 text-slate-300">{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <footer className="border-t border-white/10 px-4 py-8 text-center text-sm text-slate-400">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 md:flex-row">
          <span>RemoveBG Pro</span>
          <span className="inline-flex items-center gap-2"><Check size={16} /> Secure AI image processing platform</span>
        </div>
      </footer>
    </main>
  );
}
