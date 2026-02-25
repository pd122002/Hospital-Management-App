// models/patient.js
import mongoose from "mongoose";

const patientSchema = new mongoose.Schema(
  {
    patientId: { type: String, unique: true },
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    age: Number,
    gender: String,
    contactNumber: String,
    appointments: [
      { type: mongoose.Schema.Types.ObjectId, ref: "Appointment" },
    ],
    billing: [{ type: mongoose.Schema.Types.ObjectId, ref: "Billing" }],
    address: {
      street: String,
      city: String,
      state: String,
      pincode: String,
    },
  },
  { timestamps: true }
);

export default mongoose.models.Patient ||
  mongoose.model("Patient", patientSchema);
