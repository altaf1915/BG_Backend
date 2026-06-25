import mongoose from "mongoose";

const imageSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    originalImage: { type: String, required: true },
    originalPublicId: { type: String, default: "" },
    processedImage: { type: String, default: "" },
    processedPublicId: { type: String, default: "" },
    status: { type: String, enum: ["processing", "completed", "failed"], default: "processing" },
    fileName: { type: String, default: "" },
    downloads: { type: Number, default: 0 },
    enhanced: { type: Boolean, default: false },
    error: { type: String, default: "" }
  },
  { timestamps: true }
);

export default mongoose.model("Image", imageSchema);
