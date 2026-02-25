// models/User.js
import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  mobile: { type: Number, required: true,default: 999999999 }, // mobile number
  password: { type: String, required: true }, // hashed password
  role: { type: String, enum: ['admin', 'patient'], default: 'patient' },
}, { timestamps: true });

export default mongoose.models.User || mongoose.model('User', UserSchema);
