import { requireAuth } from "@/middleware/auth";
import { connectDB } from "@/lib/db";
import Billing from "@/models/Billing";
// Create a new bill
export async function POST(req) {
  try {
    await connectDB();
    const { user } = await requireAuth();
    if (!user) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { patientId, total, items, paymentMethod, paid } = await req.json();

    const bill = await Billing.create({
      // Ensure patientId is a valid ObjectId
      patientId,
      total,
      items,
      paymentMethod,
      createdBy: user.id,
      paid: paid || false,
    });

    return Response.json(bill, { status: 201 });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}

// Get all bills or filter by patient
export async function GET(req) {
  try {
    await connectDB();
    const { user } = await requireAuth();
    if (!user) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const patientId = searchParams.get("patientId");

    const bills = Billing.findMany({
      where: patientId ? { patientId } : {},
      orderBy: { createdAt: "desc" },
    });

    return Response.json(bills);
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}
