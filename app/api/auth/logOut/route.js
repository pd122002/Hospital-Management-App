// app/api/auth/logout/route.js
import { cookies } from "next/headers";

export async function POST() {
  cookies().set("token", "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    expires: new Date(0), // expire immediately
    path: "/",
  });

  return Response.json({ message: "Logged out successfully" });
}
