import { connectDB } from "@/lib/db";
import Patient from "@/models/Patient";
import Billing from "@/models/Billing";
import Appointment from "@/models/Appointment";
import AppointmentToBillingToggle from "../_components/AppointmentToBillingToggle";

export default async function PatientDetailPage({ params }) {
  const { id } = params;

  await connectDB();

  // fetch patient basic details (without heavy arrays)
  const patient = await Patient.findById(id).lean();
  if (!patient) {
    return (
      <div className="p-6">
        <h1 className="text-xl font-bold text-red-600">Patient not found</h1>
      </div>
    );
  }
  const { firstName, lastName, contactNumber} = patient;
  // fetch latest 10 appointments (paginated)
  const page = 1;
  const limit = 10;
  const [appointments, totalAppointments] = JSON.parse(
    JSON.stringify(
      await Promise.all([
        Appointment.find({ firstName, lastName, contactNumber })
          .sort({ date: -1 })
          .limit(limit)
          .select("date time status"),

        Appointment.countDocuments({ firstName, lastName, contactNumber }),
      ])
    )
  );

  const appointmentData = {
    data: appointments,
    page,
    totalPages: Math.ceil(totalAppointments / limit),
  };

  // fetch latest 10 billing records
  // const billingData = JSON.parse(
  //   JSON.stringify(
  //     await Billing.find({ patientId })
  //       .sort({ date: -1 })
  //       .limit(10)
  //       .select("date subtotal doctor createdBy paymentMethod").populate()
  //   )
  // );
  // console.log(billingData)

  return (
    <div className="p-6 space-y-6">
      {/* Patient Header */}
      <div className="bg-white shadow rounded-lg p-6">
        <h1 className="text-2xl font-bold text-purple-700 mb-4">
          {patient.firstName} {patient.lastName}
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700">
          <p>
            <span className="font-semibold">Patient ID:</span>{" "}
            {patient.patientId}
          </p>
          <p>
            <span className="font-semibold">Age:</span> {patient.age}
          </p>
          <p>
            <span className="font-semibold">Gender:</span> {patient.gender}
          </p>
          <p>
            <span className="font-semibold">Contact:</span>{" "}
            {patient.contactNumber}
          </p>
          {patient.address && (
            <p className="md:col-span-2">
              <span className="font-semibold">Address:</span>{" "}
              {`${patient.address.street || ""}, ${
                patient.address.city || ""
              }, ${patient.address.state || ""} - ${
                patient.address.pincode || ""
              }`}
            </p>
          )}
        </div>
      </div>

      {/* Past Appointments + Billing */}
      <AppointmentToBillingToggle
        appointmentData={appointmentData}
        // billingData={billingData}
      />
    </div>
  );
}
