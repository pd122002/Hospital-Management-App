import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Appointment from "@/models/Appointment";
import { requireAuth } from "@/middleware/auth";
import {sendAppointmentEmail} from "@/lib/email";

export async function POST(req) {
  try {
    // 🔹 Ensure user is authenticated
    const { authenticated, user} = await requireAuth();
    
    if (!authenticated) {
      return NextResponse.json({ error: "Please login to book appointment" }, { status: 401 });
    }

    const body = await req.json();
    const {
      firstName,
      lastName,
      contactNumber,
      gender,
      age,
      date,
      time,
      doctor,
    } = body;

    let errors = {};

    // 🔹 Basic validation
    if (!firstName) errors.firstName = "First name is required";
    if (!contactNumber) errors.contactNumber = "Phone number is required";
    if (!age) errors.age = "Age is required";
    if (!date) errors.date = "Date is required";
    if (!time) errors.time = "Time slot is required";

    // 🔹 Phone validation
    if (contactNumber && !/^[6-9]\d{9}$/.test(contactNumber)) {
      errors.contactNumber = "Invalid phone number";
    }

    // 🔹 Date validation
    const now = new Date();
    const appointmentDate = date ? new Date(date) : null;

    if (appointmentDate && appointmentDate < now.setHours(0, 0, 0, 0)) {
      errors.date = "Appointment date cannot be in the past";
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json({ errors }, { status: 400 });
    }

    // 🔹 Save to DB
    await connectDB();

    await Appointment.create({
      firstName,
      lastName: lastName || "",
      contactNumber,
      gender,
      age,
      date: appointmentDate,
      time,
      doctor,
      bookedBy: user.id,
    });

    await sendAppointmentEmail(user, {firstName, lastName, age, date, time, doctor});
    return NextResponse.json(
      { message: "Appointment booked successfully!" },
      { status: 201 }
    );
  } catch (error) {
    console.error("Appointment booking error:", error);
    return NextResponse.json(
      { error: "Failed to book appointment" },
      { status: 500 }
    );
  }
}
