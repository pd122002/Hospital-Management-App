import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Appointment from "@/models/Appointment";

export async function GET(req) {
  await connectDB();

  const { searchParams } = new URL(req.url);
  const filter = searchParams.get("filter"); // today, week, month

  const now = new Date();
  let start, end;

  if (filter === "today") {
    start = new Date(now.setHours(0, 0, 0, 0));
    end = new Date(now.setHours(23, 59, 59, 999));
  } else if (filter === "week") {
    const firstDay = new Date(now.setDate(now.getDate() - now.getDay()));
    start = new Date(firstDay.setHours(0, 0, 0, 0));
    const lastDay = new Date(firstDay);
    lastDay.setDate(start.getDate() + 6);
    end = new Date(lastDay.setHours(23, 59, 59, 999));
  } else if (filter === "month") {
    start = new Date(now.getFullYear(), now.getMonth(), 1);
    end = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59, 999);
  }

  // Fetch data
  const appointments = await Appointment.find({
    date: { $gte: start, $lte: end },
  }).lean();

  const totalAppointments = appointments.length;
  const pendingAppointments = appointments.filter(a => a.status === "pending").length;
  const completedAppointments = appointments.filter(a => a.status === "completed").length;
//   const totalRevenue = appointments
//     .filter(a => a.status === "completed") // count revenue only if completed
//     .reduce((sum, a) => sum + (a.fee || 0), 0);

  return NextResponse.json({
    totalAppointments,
    pendingAppointments,
    completedAppointments,
    // totalRevenue,
  });
}
