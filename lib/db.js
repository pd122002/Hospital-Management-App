// lib/db.js
import mongoose from 'mongoose';

// Reuse DB connection if it already exists (important for Next.js hot reloads)
const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error('Please define the MONGODB_URI environment variable in .env');
}

let cached =await global.mongoose || { conn: null, promise: null };

export async function connectDB() {
  if (cached.conn) return cached.conn;

  if (!cached.promise) {
    cached.promise = await mongoose.connect(MONGODB_URI
    ).then((mongoose) => mongoose);
  }

  cached.conn = await cached.promise;
  return cached.conn;
}
