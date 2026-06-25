import Image from "../models/Image.js";
import User from "../models/User.js";
import { deleteAsset, uploadBuffer } from "../utils/cloudinaryUpload.js";
import { enhanceImage, removeBackgroundWithRemoveBg } from "../services/removeBgService.js";

export async function removeBackground(req, res, next) {
  const createdImages = [];
  try {
    const files = [...(req.files?.image || []), ...(req.files?.images || [])];
    if (!files.length) return res.status(400).json({ message: "Image file is required" });
    if (files.length > 10) return res.status(400).json({ message: "Bulk uploads are limited to 10 images" });
    if (req.user.credits < files.length) return res.status(402).json({ message: "Not enough credits" });

    for (const file of files) {
      const original = await uploadBuffer(file.buffer, "removebg-pro/originals");
      const image = await Image.create({
        userId: req.user._id,
        originalImage: original.secure_url,
        originalPublicId: original.public_id,
        status: "processing",
        fileName: file.originalname
      });
      createdImages.push(image);

      const removedBuffer = await removeBackgroundWithRemoveBg(file);
      const enhancedBuffer = await enhanceImage(removedBuffer);
      const processed = await uploadBuffer(enhancedBuffer, "removebg-pro/processed");

      image.processedImage = processed.secure_url;
      image.processedPublicId = processed.public_id;
      image.status = "completed";
      image.enhanced = true;
      await image.save();
    }

    req.user.credits -= files.length;
    await req.user.save();

    res.status(201).json({
      message: files.length > 1 ? "Backgrounds removed" : "Background removed",
      image: createdImages[0],
      images: createdImages
    });
  } catch (error) {
    for (const image of createdImages) {
      image.status = "failed";
      image.error = error.message;
      await image.save().catch(() => {});
    }
    next(error);
  }
}

export async function history(req, res) {
  const page = Math.max(Number(req.query.page || 1), 1);
  const limit = Math.min(Math.max(Number(req.query.limit || 8), 1), 50);
  const skip = (page - 1) * limit;
  const status = req.query.status && req.query.status !== "all" ? req.query.status : null;
  const search = req.query.search ? new RegExp(req.query.search, "i") : null;
  const query = { userId: req.user._id };
  if (status) query.status = status;
  if (search) query.fileName = search;
  const [images, total] = await Promise.all([
    Image.find(query).sort({ createdAt: -1 }).skip(skip).limit(limit),
    Image.countDocuments(query)
  ]);
  res.json({ images, total, page, totalPages: Math.max(Math.ceil(total / limit), 1) });
}

export async function deleteImage(req, res) {
  const image = await Image.findOne({ _id: req.params.id, userId: req.user._id });
  if (!image) return res.status(404).json({ message: "Image not found" });
  await Promise.all([deleteAsset(image.originalPublicId), deleteAsset(image.processedPublicId)]);
  await image.deleteOne();
  res.json({ message: "Image deleted" });
}

export async function downloadImage(req, res) {
  const image = await Image.findOne({ _id: req.params.id, userId: req.user._id });
  if (!image || !image.processedImage) return res.status(404).json({ message: "Image not found" });
  image.downloads += 1;
  await image.save();
  await User.findByIdAndUpdate(req.user._id, { $inc: { downloads: 1 } });
  res.json({ url: image.processedImage });
}
