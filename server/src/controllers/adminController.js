import Image from "../models/Image.js";
import User from "../models/User.js";

export async function users(req, res) {
  const usersList = await User.find().sort({ createdAt: -1 }).select("-password");
  res.json({ users: usersList });
}

export async function stats(req, res) {
  const [usersCount, imageCount] = await Promise.all([User.countDocuments(), Image.countDocuments({ status: "completed" })]);
  res.json({ users: usersCount, images: imageCount });
}

export async function deleteUser(req, res) {
  if (String(req.user._id) === req.params.id) return res.status(400).json({ message: "You cannot delete your own admin account" });
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ message: "User not found" });
  await Promise.all([Image.deleteMany({ userId: user._id }), user.deleteOne()]);
  res.json({ message: "User deleted" });
}
