"use client";

import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { useDebounce } from "@/lib/useDebounce";

export default function AppointmentList({ initialData, showSearch = false,compact=false }) {
  const router = useRouter();
  const [appointments, setAppointments] = useState(initialData.data || []);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(initialData.page || 1);
  const [totalPages, setTotalPages] = useState(initialData.totalPages || 1);
  const [loading, setLoading] = useState(false);

  const debouncedQuery = useDebounce(query, 500);

  useEffect(() => {
    if (!showSearch && page === initialData.page) return; // no fetch needed

    const controller = new AbortController();

    async function fetchData() {
      setLoading(true);
      try {
        const res = await fetch(
          `/api/admin/appointment/search?query=${debouncedQuery}&page=${page}&limit=10`,
          { signal: controller.signal }
        );
        const data = await res.json();
        if (data.success) {
          setAppointments(data.data);
          setTotalPages(data.totalPages);
        }
      } catch (err) {
        if (err.name !== "AbortError") console.error(err);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
    return () => controller.abort();
  }, [debouncedQuery, page]);

  const handleRowClick = (id) => router.push(`/admin/appointment-detail/${id}`);
  const clearSearch = () => setQuery("");

  return (
    <div className="p-6 bg-gray-50 rounded-lg shadow">
      {showSearch && (
        <div className="flex gap-2 mb-4">
          <input
            type="text"
            placeholder="Search by name or mobile"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="border px-4 py-2 rounded-lg flex-1 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
          {query && (
            <button
              onClick={clearSearch}
              className="px-3 py-2 border rounded bg-gray-100 hover:bg-gray-200"
            >
              Clear
            </button>
          )}
        </div>) 
      }

      {/* Table */}
      <div className="overflow-x-auto bg-white rounded-lg shadow">
        <table className="w-full text-left">
          <thead className="bg-purple-50">
            <tr>
            
              {compact ? null :<><th className="p-4">Name</th>
              <th className="p-4">Mobile</th>
              <th className="p-4">Age</th></>}
              <th className="p-4">Date</th>
              <th className="p-4">Time</th>
              <th className="p-4">Status</th>
              
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={6} className="p-4 text-center">
                  Loading...
                </td>
              </tr>
            ) : appointments.length === 0 ? (
              <tr>
                <td colSpan={6} className="p-4 text-center text-gray-500">
                  No appointments found
                </td>
              </tr>
            ) : (
              appointments.map((appt) => (
                <tr
                  key={appt._id}
                  onClick={() => handleRowClick(appt._id)}
                  className="cursor-pointer hover:bg-gray-50 border-b"
                >
                  {compact ? null : <><td className="p-4">{appt.firstName} {appt.lastName}</td>
                  <td className="p-4">{appt.contactNumber}</td>
                  <td className="p-4">{appt.age}</td></>}
                  <td className="p-4">{new Date(appt?.date).toLocaleDateString("en-CA")}
</td>
                  <td className="p-4">{appt.time}</td>
                  <td
                    className={`p-4 font-bold ${
                      appt.status === "pending"
                        ? "text-yellow-500"
                        : appt.status === "confirmed"
                        ? "text-green-600"
                        : "text-red-600"
                    }`}
                  >
                    {appt.status}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex justify-between items-center mt-4">
        <button
          disabled={page <= 1}
          onClick={() => setPage(page - 1)}
          className="px-3 py-1 border rounded disabled:opacity-50 hover:bg-gray-100"
        >
          Previous
        </button>
        <span className="text-gray-700 font-medium">
          Page {page} of {totalPages}
        </span>
        <button
          disabled={page >= totalPages}
          onClick={() => setPage(page + 1)}
          className="px-3 py-1 border rounded disabled:opacity-50 hover:bg-gray-100"
        >
          Next
        </button>
      </div>
    </div>
  );
}
