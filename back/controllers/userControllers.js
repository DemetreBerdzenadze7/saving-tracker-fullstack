import User from "../models/userModel.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import OtpCode from "../models/otpCodeModel.js";
import sendEmail from "../utils/emailService.js";
import otpEmailTemplate from "../utils/otpEmailTemplate.js";

const signUp = async (req, res) => {
  const { name, email, password } = req.body;

  if (
    !name ||
    !name.trim() ||
    !email ||
    !email.trim() ||
    !password ||
    !password.trim()
  )
    return res.status(400).json({ message: "Please fill all inputs!" });

  if (password.length < 6)
    return res
      .status(400)
      .json({ message: "Password must be at least 6 characters!" });

  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = await User.create({
    name,
    email,
    password: hashedPassword,
  });

  const userObj = newUser.toObject();

  res.status(201).json({ message: "User created!" });
};

const logIn = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !email.trim() || !password || !password.trim())
    return res.status(400).json({ message: "Please fill all inputs!" });

  const user = await User.findOne({ email });

  if (!user)
    return res.status(401).json({ message: "Email or password is incorrect!" });

  const isPasswordValid = await bcrypt.compare(password, user.password);

  if (!isPasswordValid)
    return res.status(401).json({ message: "Email or password is incorrect!" });

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });

  const userObj = user.toObject();
  delete userObj.password;

  res.json({ token, user: userObj, message: "Successfully logged in!" });
};

const forgotPassword = async (req, res) => {
  const { email } = req.body;

  if (!email || !email.trim())
    return res.status(400).json({ message: "Please enter your email!" });

  const user = await User.findOne({ email });

  if (!user) return res.status(404).json({ message: "User not found!" });

  const otpCode = Math.floor(100000 + Math.random() * 900000).toString();
  const otpExpiry = new Date(Date.now() + 10 * 60 * 1000);

  await OtpCode.deleteMany({ userId: user._id });
  await OtpCode.create({ userId: user._id, otpCode, otpExpiry });

  await sendEmail(
    email,
    "Your password reset code",
    otpEmailTemplate(otpCode),
  );

  res.json({ message: "Code sent to your email!" });
};

const resetPassword = async (req, res) => {
  const { email, otpCode, newPassword } = req.body;

  if (
    !email ||
    !email.trim() ||
    !otpCode ||
    !otpCode.trim() ||
    !newPassword ||
    !newPassword.trim()
  )
    return res.status(400).json({ message: "Please fill all inputs!" });

  const user = await User.findOne({ email });

  if (!user) return res.status(404).json({ message: "User not found!" });

  const code = await OtpCode.findOne({ userId: user._id });

  if (!code) return res.status(404).json({ message: "OTP code not found!" });

  if (code.otpCode !== otpCode || code.otpExpiry < new Date())
    return res.status(400).json({ message: "Invalid OTP code!" });

  if (newPassword.length < 6)
    return res
      .status(400)
      .json({ message: "Password must be at least 6 characters!" });

  const hashedPassword = await bcrypt.hash(newPassword, 10);

  await User.findOneAndUpdate({ email }, { password: hashedPassword });

  await OtpCode.deleteMany({ userId: user._id });

  res.json({ message: "Password updated!" });
};

export { signUp, logIn, forgotPassword, resetPassword };
