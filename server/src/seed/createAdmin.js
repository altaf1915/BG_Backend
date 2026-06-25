import dotenv from "dotenv";
dotenv.config();

import connectDB from "../config/db.js";
import User from "../models/User.js";

const [email, password, name = "RemoveBG Admin"] = process.argv.slice(2);

if (!email || !password) {
  console.log("Usage: node src/seed/createAdmin.js admin@example.com strongpassword \"Admin Name\"");
  process.exit(1);
}

await connectDB();
const existing = await User.findOne({ email });
if (existing) {
  existing.role = "admin";
  existing.password = password;
  existing.name = name;
  await existing.save();
  console.log("Admin updated");
} else {
  await User.create({ email, password, name, role: "admin", credits: 1000 });
  console.log("Admin created");
}
process.exit(0);
