// app/api/auth/register/route.js
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import bcrypt from "bcrypt";

export async function POST(req) {
  try {
    await connectDB();
    const { name, email, mobile, password } = await req.json();
    if (!name || !email || !password) {
      return new Response(
        JSON.stringify({ error: "name, email, password required" }),
        { status: 400 }
      );
    }
    const existing = await User.findOne({ email });
    if (existing)
      return new Response(JSON.stringify({ error: "Email already in use" }), {
        status: 400,
      });
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      mobile,
      password: hashedPassword,
    });

    return Response.json(
      {
        message: "User registered successfully",
      },
      { status: 201 }
    );

    // return new Response(JSON.stringify({ message: 'User registered successfully' }), { status: 201 });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 400,
    });
  }
}
