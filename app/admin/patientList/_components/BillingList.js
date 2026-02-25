"use client";

import { useState, useEffect } from "react";

export default function BillingList() {
  const [billings, setBillings] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    async function fetchData() {
      setLoading(true);
      setError("");
      try {
        const baseUrl = process.env.NEXT_PUBLIC_API_URL || "";
        const res = await fetch(
          `${baseUrl}/api/admin/billing?page=${page}&limit=10`,
          { signal: controller.signal, credentials: "include" }
        );

        if (!res.ok) throw new Error(`Error ${res.status}: ${res.statusText}`);

        const data = await res.json();
        if (data.success) {
          setBillings(data.data);
          setTotalPages(data.totalPages);
        } else {
          setError("Failed to load billing data");
        }
      } catch (err) {
        if (err.name !== "AbortError") {
          console.error(err);
          setError("Something went wrong while fetching data");
        }
      } finally {
        setLoading(false);
      }
    }

    fetchData();
    return () => controller.abort();
  }, [page]);

  return (
    <div className="p-6 bg-gray-50 rounded-lg shadow-md">
      <div className="overflow-x-auto bg-white rounded-lg shadow border">
        <table className="w-full text-left border-collapse">
          <thead className="bg-green-50 text-gray-700 sticky top-0 z-10">
            <tr>
              <th className="p-4 font-medium">Date</th>
              <th className="p-4 font-medium">Subtotal</th>
              <th className="p-4 font-medium">Doctor</th>
              <th className="p-4 font-medium">Created By</th>
              <th className="p-4 font-medium">Payment Method</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={5} className="p-4 text-center">
                  Loading...
                </td>
              </tr>
            ) : error ? (
              <tr>
                <td colSpan={5} className="p-4 text-center text-red-500">
                  {error}
                </td>
              </tr>
            ) : billings.length === 0 ? (
              <tr>
                <td colSpan={5} className="p-4 text-center text-gray-500">
                  No bills found
                </td>
              </tr>
            ) : (
              billings.map((bill) => (
                <tr
                  key={bill._id}
                  className="cursor-pointer hover:bg-gray-50 border-b transition"
                >
                  <td className="p-4">
                    {new Date(bill?.createdAt).toLocaleDateString("en-CA")}
                  </td>
                  <td className="p-4">₹{bill.subtotal}</td>
                  <td className="p-4">{bill.doctor}</td>
                  <td className="p-4 font-medium">{bill.createdBy}</td>
                  <td className="p-4 font-medium">{bill.paymentMethod}</td>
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
