import Patient from "@/models/Patient";
import { requireAuth } from "@/middleware/auth";

// Get single patient
export async function GET(req, { params }) {
  try {
    const { user } = await requireAuth();
    if (!user) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = params;
    console.log(id);
    const patient = await Patient.findOne({
      patientId: id,
    });

    if (!patient) {
      return Response.json({ error: "Patient not found" }, { status: 404 });
    }

    return Response.json(patient);
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}

// Update patient
export async function PUT(req, { params }) {
  try {
    const user = await requireAuth(req);
    if (!user) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const { name, email, phone, dob, address } = await req.json();

    const updated = await Patient.update({
      where: { id },
      data: {
        name,
        email,
        phone,
        dob: dob ? new Date(dob) : null,
        address,
      },
    });

    return Response.json(updated);
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}

// Delete patient
export async function DELETE(req, { params }) {
  try {
    const user = await requireAuth(req);
    if (!user) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;

    await Patient.delete({ where: { id } });

    return Response.json({ message: "Patient deleted successfully" });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}
