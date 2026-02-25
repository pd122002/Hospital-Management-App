import { connectDB } from "@/lib/db";
import Invoice from "@/models/Billing";
import { requireAuth } from "@/middleware/auth";
import Patient from "@/models/Patient";

export async function POST(req) {
  try {
    const { user } = await requireAuth();
    if (!user) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }
    await connectDB();
    const body = await req.json();

    const { patientId, items, total, paymentMethod, doctor } = body;

    if (!patientId || !items?.length) {
      return Response.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const invoice = await Invoice.create({
      patientId,
      items,
      subtotal: total,
      paymentMethod,
      doctor,
      createdBy: user.id,
    });
    const existingPatient = await Patient.findOne({ patientId });
    if (existingPatient) {
      await Patient.updateOne(
        { _id: existingPatient._id },
        { $addToSet: { billing: invoice._id } }
      );
    }

    return Response.json({ success: true, invoice });
  } catch (err) {
    return Response.json({ error: "Server error" }, { status: 500 });
  }
}
