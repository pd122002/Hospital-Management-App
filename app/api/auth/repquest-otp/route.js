import bcrypt from "bcrypt";
import { connectDB } from "@/lib/db"; 
import nodemailer from "nodemailer";
import Otp from "@/models/Otp";
import User from "@/models/User";

export async function POST(req) {
  try {
    await connectDB(); // ✅ ensure db is connected

    const { email } = await req.json();

    // ✅ Correct for Mongoose
    const user = await User.findOne({ email });
    if (!user) {
      return new Response(JSON.stringify({ error: "User not found" }), { status: 404 });
    }

    // Generate OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpHash = await bcrypt.hash(otp, 8);
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000);

    // ✅ Correct field names for Mongoose
    await Otp.findOneAndUpdate(
      { userId: user._id },
      { otpHash, expiresAt },
      { upsert: true, new: true }
    );

    // Send OTP email
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
    });

    await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to: email,
      subject: "Your OTP - Manglam EyeCare",
      html: `<p>Your OTP is: <b>${otp}</b>. It will expire in 10 minutes.</p>`,
    });

    return new Response(JSON.stringify({ message: "OTP sent successfully", email}), { status: 200 });
  } catch (error) {
    return new Response(JSON.stringify({ message: "Something went wrong.." }), { status: 500 });
  }
}
