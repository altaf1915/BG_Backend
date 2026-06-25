import { v2 as cloudinary } from "cloudinary";

const requiredCloudinaryKeys = ["CLOUDINARY_CLOUD_NAME", "CLOUDINARY_API_KEY", "CLOUDINARY_API_SECRET"];
const missingCloudinaryKeys = requiredCloudinaryKeys.filter((key) => !process.env[key]);

if (missingCloudinaryKeys.length) {
  throw new Error(`Missing Cloudinary environment variables: ${missingCloudinaryKeys.join(", ")}`);
}

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true
});

export default cloudinary;
