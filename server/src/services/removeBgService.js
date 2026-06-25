import axios from "axios";
import FormData from "form-data";

export async function removeBackgroundWithRemoveBg(file) {
  if (!process.env.REMOVE_BG_API_KEY) {
    throw new Error("REMOVE_BG_API_KEY is not configured");
  }

  const form = new FormData();
  form.append("size", "auto");
  form.append("image_file", file.buffer, {
    filename: file.originalname,
    contentType: file.mimetype
  });

  try {
    const response = await axios.post("https://api.remove.bg/v1.0/removebg", form, {
      headers: {
        ...form.getHeaders(),
        "X-Api-Key": process.env.REMOVE_BG_API_KEY
      },
      responseType: "arraybuffer",
      maxBodyLength: Infinity
    });

    return Buffer.from(response.data);
  } catch (error) {
    const apiMessage = error.response?.data
      ? Buffer.from(error.response.data).toString()
      : error.message;
    throw new Error(`remove.bg request failed: ${apiMessage}`);
  }
}

export async function enhanceImage(buffer) {
  return buffer;
}
