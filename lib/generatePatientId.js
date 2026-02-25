// lib/generatePatientId.js
import Patient from "../models/Patient.js";
import { connectDB } from "./db.js";

export async function generatePatientId() {
  try {
    await connectDB();
    const today = new Date();
    const year = today.getFullYear();

    // Count how many patients already registered this year
    const count = await Patient.countDocuments({
      createdAt: {
        $gte: new Date(`${year}-01-01`),
        $lt: new Date(`${year + 1}-01-01`),
      },
    });

    // Generate ID like P202500001
    const patientId = `P${year}${String(count + 1).padStart(5, "0")}`;
    return patientId;
  } catch (error) {
    console.error("Error generating patient ID:", error);
    throw new Error("Could not generate patient ID");
  }
}
