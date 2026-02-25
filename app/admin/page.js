

// app/admin/page.js
import AppointmentList from "./_components/AppointmentList"; // client component
import StatFilter from "./_components/Stats";

export default async function AdminPage() {

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

  // Fetch first page for SEO
  const res = await fetch(`${baseUrl}/api/admin/appointment/search?page=1&limit=10`, {
    cache: "no-store",
  });

  if (!res.ok) throw new Error("Failed to load appointments");

  const initialData = await res.json();

  return (
    <>
      {/* Header */}
      <header className="bg-white shadow-md p-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-purple-700">Mangalam Eyecare</h1>
        <div className="flex gap-4">
          <a
            href="/appointment"
            className="bg-purple-600 text-white py-3 px-3 rounded-lg shadow hover:bg-purple-700"
          >
            Book Appointment
          </a>
          <a
            href="/admin/invoiceGenerate"
            className="bg-green-600 text-white py-3 px-3 rounded-lg shadow hover:bg-green-700"
          >
            Generate Invoice
          </a>
        </div>
      </header>

      {/* Main Dashboard */}
      <main className="p-6 space-y-6">
        {/* Stats */}
        <StatFilter />

        {/* Appointment List */}
        <AppointmentList initialData={initialData} showSearch={true} />
      </main>
    </>
  );
}
