import mongoose from 'mongoose';

const BillingSchema = new mongoose.Schema(
  {
    patientId: { type: String },
    items: [{ description: String,quantity:Number,discount:Number, amount: Number }],
    subtotal: Number,
    doctor: String,
    paymentMethod: { type: String, enum: ['cash', 'online', 'other'], default: 'cash' },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, default: null },
    // You can add more fields as needed, like invoice number, due date, etc.
  },
  { timestamps: true }
);

export default mongoose.models.Billing || mongoose.model('Billing', BillingSchema);