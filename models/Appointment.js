// models/Appointment.js
import mongoose from 'mongoose';

const AppointmentSchema = new mongoose.Schema({
  firstName: { type: String, required: true },
  lastName: { type: String, },
  age: { type: Number, required: true },
  contactNumber: { type: String, required: true },
  date: { type: Date, required: true },
  time: { type: String, required: true }, // Store time as a string (e.g., "14:30")
  doctor: String,
  gender: {type:String,enum:['Male', 'Female', 'other'],default:'other' },
  bookedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  status: { type: String, enum: ['pending', 'confirmed', 'cancelled'], default: 'pending' },

}, { timestamps: true });

export default mongoose.models.Appointment || mongoose.model('Appointment', AppointmentSchema);
