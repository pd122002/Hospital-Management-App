// /api/admin/appointment/search.js
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Appointment from "@/models/Appointment";

export async function GET(req) {
  await connectDB();

  const { searchParams } = new URL(req.url);
  const query = searchParams.get("query") || "";
  const page = parseInt(searchParams.get("page")) || 1;
  const limit = parseInt(searchParams.get("limit")) || 10;

  const skip = (page - 1) * limit;

  // Search by firstName, lastName, or contactNumber
  const filter = query
    ? {
        $or: [
          { firstName: { $regex: query, $options: "i" } },
          { lastName: { $regex: query, $options: "i" } },
          { contactNumber: { $regex: query, $options: "i" } },
        ],
      }
    : {};

  const total = await Appointment.countDocuments(filter);
  const results = await Appointment.find(filter)
    .sort({ date: -1 })
    .skip(skip)
    .limit(limit);
  

  return NextResponse.json({
    success: true,
    data: results,
    page,
    totalPages: Math.ceil(total / limit),
    totalItems: total,
  });
}
