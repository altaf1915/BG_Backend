import multer from "multer";

const storage = multer.memoryStorage();
const maxSizeMb = Number(process.env.MAX_FILE_SIZE_MB || 10);

const upload = multer({
  storage,
  limits: { fileSize: maxSizeMb * 1024 * 1024 },
  fileFilter(req, file, cb) {
    const allowed = ["image/png", "image/jpeg", "image/webp"];
    if (!allowed.includes(file.mimetype)) return cb(new Error("Only PNG, JPG, JPEG, and WEBP files are allowed"));
    cb(null, true);
  }
});

export default upload;
