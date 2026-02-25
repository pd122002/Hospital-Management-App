import { connectDB } from "@/lib/db";
import User from "@/models/User";
import OTP from "@/models/Otp";
import bcrypt from "bcrypt";

export async function POST(req) {
  try {
    await connectDB();

    const { email, otp, password } = await req.json();

    // 1. Find user
    const user = await User.findOne({ email });
    if (!user) {
      return new Response(JSON.stringify({ error: "User not found" }), { status: 404 });
    }

    // 2. Find OTP token for this user
    const token = await OTP.findOne({ userId: user._id });
    if (!token) {
      return new Response(JSON.stringify({ error: "OTP not found" }), { status: 400 });
    }

    // 3. Check OTP validity
    const isMatch = await bcrypt.compare(otp, token.otpHash); // compare hashed otp
    if (!isMatch || token.expiresAt < new Date()) {
      return new Response(JSON.stringify({ error: "Invalid or expired OTP" }), { status: 400 });
    }

    // 4. Hash new password
    const hashedPassword = await bcrypt.hash(password, 10);

    // 5. Update user password
    await User.updateOne({ _id: user._id }, { $set: { password: hashedPassword } });

    // 6. Delete OTP after successful use
    await OTP.deleteOne({ userId: user._id });

    return new Response(JSON.stringify({ message: "Your Password has been changed" }), { status: 200 });
  } catch (error) {
    console.error(error);
    return new Response(JSON.stringify({ error: "Something went wrong" }), { status: 500 });
  }
}
