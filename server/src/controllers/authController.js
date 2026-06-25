import { validationResult } from "express-validator";
import User from "../models/User.js";
import { sendToken } from "../utils/token.js";

const publicUser = (user) => ({
  _id: user._id,
  name: user.name,
  email: user.email,
  profileImage: user.profileImage,
  role: user.role,
  credits: user.credits,
  apiKey: user.apiKey,
  downloads: user.downloads
});

export async function register(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(422).json({ message: "Validation failed", errors: errors.array() });
  const { name, email, password } = req.body;
  const existing = await User.findOne({ email });
  if (existing) return res.status(409).json({ message: "Email already registered" });
  const user = await User.create({ name, email, password });
  const token = sendToken(res, user);
  res.status(201).json({ token, user: publicUser(user) });
}

export async function login(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(422).json({ message: "Validation failed", errors: errors.array() });
  const { email, password } = req.body;
  const user = await User.findOne({ email }).select("+password");
  if (!user || !(await user.matchPassword(password))) return res.status(401).json({ message: "Invalid email or password" });
  const token = sendToken(res, user);
  res.json({ token, user: publicUser(user) });
}

export function logout(req, res) {
  res.clearCookie("token");
  res.json({ message: "Logged out" });
}

export function profile(req, res) {
  res.json({ user: publicUser(req.user) });
}

export async function updateProfile(req, res) {
  const { name, email, password, profileImage } = req.body;
  const user = await User.findById(req.user._id).select("+password");
  if (email && email !== user.email) {
    const existing = await User.findOne({ email });
    if (existing) return res.status(409).json({ message: "Email already in use" });
    user.email = email;
  }
  if (name) user.name = name;
  if (profileImage !== undefined) user.profileImage = profileImage;
  if (password) user.password = password;
  await user.save();
  res.json({ user: publicUser(user) });
}
