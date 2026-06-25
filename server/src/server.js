import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, "../.env") });

const [{ default: app }, { default: connectDB }] = await Promise.all([
  import("./app.js"),
  import("./config/db.js")
]);

const port = process.env.PORT || 5000;

try {
  await connectDB();
  app.listen(port, () => {
    console.log(`RemoveBG Pro API running on port ${port}`);
  });
} catch (error) {
  console.error("Failed to start RemoveBG Pro API:", error.message);
  process.exit(1);
}
