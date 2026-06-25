import { Download, ImagePlus, Loader2, UploadCloud } from "lucide-react";
import { useRef, useState } from "react";
import toast from "react-hot-toast";
import api from "../api/http.js";
import Button from "../components/Button.jsx";
import PageHeader from "../components/PageHeader.jsx";
import { useAuth } from "../state/AuthContext.jsx";

export default function RemoveBackground() {
  const inputRef = useRef(null);
  const { refreshProfile } = useAuth();
  const [file, setFile] = useState(null);
  const [files, setFiles] = useState([]);
  const [preview, setPreview] = useState("");
  const [result, setResult] = useState(null);
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(false);

  const acceptFiles = (nextFiles) => {
    const validFiles = Array.from(nextFiles || []).filter((item) => ["image/png", "image/jpeg", "image/webp"].includes(item.type));
    if (!validFiles.length) return toast.error("Use PNG, JPG, JPEG, or WEBP");
    if (validFiles.length > 10) return toast.error("Bulk upload supports up to 10 images");
    setFiles(validFiles);
    setFile(validFiles[0]);
    setResult(null);
    setPreview(URL.createObjectURL(validFiles[0]));
  };

  const process = async () => {
    if (!file) return toast.error("Upload an image first");
    const body = new FormData();
    files.forEach((item) => body.append(files.length > 1 ? "images" : "image", item));
    setLoading(true);
    setProgress(18);
    const timer = setInterval(() => setProgress((value) => Math.min(value + 13, 92)), 450);
    try {
      const { data } = await api.post("/image/remove", body, { headers: { "Content-Type": "multipart/form-data" } });
      setResult(data.image);
      setProgress(100);
      await refreshProfile();
      toast.success("Upload complete");
    } catch (error) {
      toast.error(error.response?.data?.message || "Processing failed");
    } finally {
      clearInterval(timer);
      setLoading(false);
    }
  };

  return (
    <div>
      <PageHeader eyebrow="Remove Background" title="Drag, drop, remove, download" subtitle="Supports PNG, JPG, JPEG, and WEBP with transparent PNG output." />
      <section
        onDrop={(event) => {
          event.preventDefault();
          acceptFiles(event.dataTransfer.files);
        }}
        onDragOver={(event) => event.preventDefault()}
        className="glass grid min-h-72 place-items-center rounded-3xl border-dashed p-8 text-center"
      >
        <input ref={inputRef} hidden multiple type="file" accept="image/png,image/jpeg,image/webp" onChange={(e) => acceptFiles(e.target.files)} />
        <div>
          <div className="mx-auto mb-5 grid h-16 w-16 place-items-center rounded-3xl bg-white text-slate-950">
            <UploadCloud />
          </div>
          <h2 className="text-2xl font-black">Drag & Drop Upload</h2>
          <p className="mt-2 text-slate-300">PNG, JPG, JPEG, WEBP up to 10MB each. Select up to 10 images for bulk removal.</p>
          <Button onClick={() => inputRef.current.click()} className="mt-6" type="button">
            <ImagePlus size={18} />
            Choose Image
          </Button>
        </div>
      </section>

      {(preview || result) && (
        <section className="mt-5 grid gap-5 lg:grid-cols-2">
          <div className="glass rounded-3xl p-4">
            <h3 className="mb-4 font-bold">Original Image</h3>
            {preview && <img src={preview} alt="Original preview" className="h-96 w-full rounded-2xl object-contain" />}
          </div>
          <div className="glass rounded-3xl p-4">
            <h3 className="mb-4 font-bold">Removed Background</h3>
            <div className="checker grid h-96 place-items-center rounded-2xl">
              {result?.processedImage ? (
                <img src={result.processedImage} alt="Background removed" className="h-full w-full object-contain" />
              ) : (
                <p className="text-slate-700">Processed image preview appears here</p>
              )}
            </div>
          </div>
        </section>
      )}

      <div className="glass mt-5 rounded-3xl p-5">
        {loading && (
          <div className="mb-4">
            <div className="mb-2 flex items-center gap-2 text-sm text-slate-300">
              <Loader2 className="animate-spin" size={16} />
              Processing {progress}%
            </div>
            <div className="h-3 overflow-hidden rounded-full bg-white/10">
              <div className="h-full rounded-full bg-gradient-to-r from-primary-500 to-accent-pink transition-all" style={{ width: `${progress}%` }} />
            </div>
          </div>
        )}
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button disabled={!file || loading} onClick={process}>{loading ? "Processing..." : files.length > 1 ? `Remove ${files.length} Backgrounds` : "Remove Background"}</Button>
          <a href={result?.processedImage || "#"} download className={!result?.processedImage ? "pointer-events-none opacity-50" : ""}>
            <Button variant="secondary" type="button">
              <Download size={18} />
              Download Transparent PNG
            </Button>
          </a>
          <a href={result?.processedImage || "#"} download className={!result?.processedImage ? "pointer-events-none opacity-50" : ""}>
            <Button variant="subtle" type="button">Download HD</Button>
          </a>
        </div>
      </div>
    </div>
  );
}
