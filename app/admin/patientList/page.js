// app/admin/patients/page.js
import PatientListClient from "./_components/PatientList";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

export default async function PatientsPage() {
  const res = await fetch(`${baseUrl}/api/patient?page=1&limit=7`, {
    cache: "no-store",
  });

  if (!res.ok) throw new Error("Failed to fetch patients");

  const initialData = await res.json();

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-purple-700 mb-6">Patient List</h1>
      <PatientListClient initialData={initialData} />
    </div>
  );
}
