import React from "react";
import { Download, Search, Trash2 } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import api from "../api/http.js";
import Button from "../components/Button.jsx";
import PageHeader from "../components/PageHeader.jsx";

export default function History() {
  const [images, setImages] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const load = () => {
    api.get(`/image/history?page=${page}&search=${search}&status=${filter}`).then(({ data }) => {
      setImages(data.images);
      setTotalPages(data.totalPages);
    });
  };

  useEffect(() => {
    load();
  }, [page, filter]);

  const rows = useMemo(() => images, [images]);

  const remove = async (id) => {
    await api.delete(`/image/${id}`);
    toast.success("Image deleted");
    load();
  };

  return (
    <div>
      <PageHeader eyebrow="History" title="Download history" subtitle="Search, filter, download, or delete processed files." />
      <div className="glass mb-5 flex flex-col gap-3 rounded-3xl p-4 md:flex-row">
        <label className="flex flex-1 items-center gap-3 rounded-2xl bg-white/10 px-4 py-3">
          <Search size={18} />
          <input value={search} onChange={(e) => setSearch(e.target.value)} onKeyDown={(e) => e.key === "Enter" && load()} className="w-full bg-transparent outline-none" placeholder="Search by filename" />
        </label>
        <select value={filter} onChange={(e) => setFilter(e.target.value)} className="rounded-2xl bg-slate-900 px-4 py-3 text-white outline-none">
          <option value="all">All</option>
          <option value="completed">Completed</option>
          <option value="failed">Failed</option>
        </select>
        <Button onClick={load}>Search</Button>
      </div>
      <div className="grid gap-4">
        {rows.map((image) => (
          <article key={image._id} className="glass grid gap-4 rounded-3xl p-4 md:grid-cols-[1fr_1fr_auto] md:items-center">
            <img src={image.originalImage} alt="Original" className="h-40 w-full rounded-2xl object-cover" />
            <div className="checker h-40 rounded-2xl p-2">
              <img src={image.processedImage} alt="Processed" className="h-full w-full object-contain" />
            </div>
            <div className="flex gap-2 md:flex-col">
              <a href={image.processedImage} download>
                <Button variant="secondary" className="px-4"><Download size={17} /> Download</Button>
              </a>
              <Button variant="danger" onClick={() => remove(image._id)} className="px-4"><Trash2 size={17} /> Delete</Button>
            </div>
          </article>
        ))}
      </div>
      <div className="mt-5 flex justify-center gap-3">
        <Button variant="secondary" disabled={page <= 1} onClick={() => setPage((value) => value - 1)}>Previous</Button>
        <span className="rounded-xl bg-white/10 px-4 py-3 text-sm">Page {page} of {totalPages}</span>
        <Button variant="secondary" disabled={page >= totalPages} onClick={() => setPage((value) => value + 1)}>Next</Button>
      </div>
    </div>
  );
}
