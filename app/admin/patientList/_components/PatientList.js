"use client";

import { useState, useEffect } from "react";
import { useDebounce } from "@/lib/useDebounce";
import { useRouter } from "next/navigation";

export default function PatientListClient({ initialData }) {
  const router = useRouter();

  // States
  const [patients, setPatients] = useState(initialData?.patients || []);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(initialData?.page || 1);
  const [totalPages, setTotalPages] = useState(initialData?.totalPages || 1);

  // Search
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 400);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchPatients() {
      setLoading(true);
      setError("");
      try {
        const baseUrl = process.env.NEXT_PUBLIC_API_URL || "";
        let url = `${baseUrl}/api/patient?page=${currentPage}&limit=7`;
        if (debouncedSearch.trim() !== "") {
          url += `&search=${encodeURIComponent(debouncedSearch.trim())}`;
        }

        const res = await fetch(url, {
          signal: controller.signal,
          credentials: "include", // if using cookies/auth
        });

        if (!res.ok) throw new Error(`Error ${res.status}: ${res.statusText}`);

        const data = await res.json();
        if (data?.patients) {
          setPatients(data.patients);
          setTotalPages(data.totalPages || 1);
        } else {
          setError("Unexpected API response");
        }
      } catch (err) {
        if (err.name !== "AbortError") {
          console.error(err);
          setError("Failed to load patients");
        }
      } finally {
        setLoading(false);
      }
    }

    fetchPatients();
    return () => controller.abort();
  }, [currentPage, debouncedSearch]);

  const handleRowClick = (id) => {
    router.push(`/admin/patientList/${id}`);
  };

  return (
    <div className="p-6 bg-gray-50 rounded-lg shadow">
      {/* Search */}
      <div className="mb-4 flex items-center gap-2">
        <input
          type="text"
          placeholder="Search by name or phone..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1); // reset to first page
          }}
          className="w-full md:w-1/3 px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
        />
      </div>

      {/* Table */}
      <div className="bg-white shadow rounded-lg overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead className="bg-purple-50">
            <tr>
              <th className="p-4 border-b">ID</th>
              <th className="p-4 border-b">Name</th>
              <th className="p-4 border-b">Phone</th>
              <th className="p-4 border-b">Address</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              // Skeleton loader
              Array.from({ length: 5 }).map((_, i) => (
                <tr key={i} className="animate-pulse border-b">
                  {Array.from({ length: 4 }).map((_, j) => (
                    <td key={j} className="p-4">
                      <div className="h-4 w-3/4 bg-gray-200 rounded"></div>
                    </td>
                  ))}
                </tr>
              ))
            ) : error ? (
              <tr>
                <td colSpan={4} className="p-4 text-center text-red-500">
                  {error}
                </td>
              </tr>
            ) : patients.length === 0 ? (
              <tr>
                <td colSpan={4} className="p-4 text-center text-gray-500">
                  No patients found
                </td>
              </tr>
            ) : (
              patients.map((patient) => (
                <tr
                  key={patient._id}
                  onClick={() => handleRowClick(patient._id)}
                  className="cursor-pointer hover:bg-gray-50 border-b transition"
                >
                  <td className="p-4 border-b">{patient.patientId}</td>
                  <td className="p-4 border-b">
                    {patient.firstName} {patient.lastName}
                  </td>
                  <td className="p-4 border-b">{patient.contactNumber}</td>
                  <td className="p-4 border-b">
                    {patient.address
                      ? `${patient.address.city || ""}, ${patient.address.state || ""}`
                      : "N/A"}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center mt-6 space-x-2">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((prev) => prev - 1)}
            className="px-4 py-2 rounded-lg border bg-white text-gray-700 hover:bg-gray-100 disabled:opacity-50"
          >
            Prev
          </button>
          <span className="px-4 py-2">
            Page {currentPage} of {totalPages}
          </span>
          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((prev) => prev + 1)}
            className="px-4 py-2 rounded-lg border bg-white text-gray-700 hover:bg-gray-100 disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
