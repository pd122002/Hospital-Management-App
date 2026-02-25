import { NextResponse } from "next/server";
import {connectDB} from "@/lib/db";
import Billing from "@/models/Billing"; // your billing mongoose model

// GET /api/admin/billing/search?query=&page=1&limit=10
export async function GET(req) {
  try {
    await connectDB();

    const { searchParams } = new URL(req.url);
    const page = parseInt(searchParams.get("page")) || 1;
    const limit = parseInt(searchParams.get("limit")) || 10;

    

    const totalDocs = await Billing.countDocuments();
    const bills = await Billing.find()
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    return NextResponse.json({
      success: true,
      data: bills,
      page,
      totalPages: Math.ceil(totalDocs / limit),
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 }
    );
  }
}
