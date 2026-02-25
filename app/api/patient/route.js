import { requireAuth } from "@/middleware/auth";
import Patient from "@/models/Patient";
import { generatePatientId } from "@/lib/generatePatientId";
import { connectDB } from "@/lib/db";

// Create new patient
export async function POST(req) {
  try {
    await connectDB();
    const { user } = await requireAuth();
    if (!user) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { firstName, lastName, age, contactNumber, gender, address, appointmentId } =
      await req.json();
     if(!firstName || !age || !contactNumber || !gender || !address){
      return Response.json({error:"All Fields are required"}, {status:400})
     }
     const existingPatient = await Patient.findOne({contactNumber, firstName});
    if (existingPatient) {
  await Patient.updateOne(
    { _id: existingPatient._id },
    { $addToSet: { appointments: appointmentId } }
  );

  return Response.json(
    { error: "Patient with same name and contact already exists" },
    { status: 400 }
  );
}

    const patientId = await generatePatientId();
    const patient = await Patient.create({
      patientId,
      firstName,
      lastName,
      age,
      contactNumber,
      gender,
      address,
      appointments:[appointmentId]
    });

    return Response.json(patient, { status: 201 });
  } catch (err) {
    return Response.json({ error: "something went wrong" }, { status: 500 });
  }
}

// Get all patients
export async function GET(req) {
  await connectDB();

  const { searchParams } = new URL(req.url);
  const page = parseInt(searchParams.get("page")) || 1;
  const limit = parseInt(searchParams.get("limit")) || 10;
  const search = searchParams.get("search") || "";

  try {
    const skip = (page - 1) * limit;

    // Build search filter
    let filter = {};
    if (search) {
      const regex = new RegExp(search, "i");

      filter = {
        $or: [
          { firstName: regex },
          { lastName: regex },
          { contactNumber: regex },
          {
            // Match full name: firstName + " " + lastName
            $expr: {
              $regexMatch: {
                input: { $concat: ["$firstName", " ", "$lastName"] },
                regex: search,
                options: "i",
              },
            },
          },
        ],
      };
    }

    // Fetch patients with pagination
    const patients = await Patient.find(filter)
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    const totalPatients = await Patient.countDocuments(filter);
    const totalPages = Math.ceil(totalPatients / limit);

    return new Response(
      JSON.stringify({
        patients,
        totalPages,
        currentPage: page,
        totalPatients,
      }),
      { status: 200 }
    );
  } catch (error) {
    console.error("Error fetching patients:", error);
    return new Response(
      JSON.stringify({ error: "Failed to fetch patients" }),
      { status: 500 }
    );
  }
}
