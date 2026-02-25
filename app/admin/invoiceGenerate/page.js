"use client";

import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";

export default function InvoicePage() {
  const [patientId, setPatientId] = useState("");
  const [patient, setPatient] = useState(null);
  const [doctor, setDoctor] = useState("Dr. Ashish");
  const [paymentMethod, setPaymentMethod] = useState("online");
  const [loadingPatient, setLoadingPatient] = useState(false);

  const [items, setItems] = useState([
    { description: "", quantity: 1, amount: 0, discount: 0 },
  ]);
  const [loadingInvoice, setLoadingInvoice] = useState(false);

  // Fetch patient by ID
  const fetchPatient = async () => {
    if (!patientId) return toast.error("Please enter Patient ID");
    setLoadingPatient(true);
    try {
      const res = await fetch(`/api/patient/${patientId}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Patient not found");

      setPatient(data);
      toast.success("Patient details loaded");
    } catch (err) {
      toast.error(err.message);
      setPatient(null);
    } finally {
      setLoadingPatient(false);
    }
  };

  // Item management
  const addItem = () =>
    setItems([
      ...items,
      { description: "", quantity: 1, amount: 0, discount: 0 },
    ]);
  const removeItem = (index) => setItems(items.filter((_, i) => i !== index));
  const updateItem = (index, field, value) => {
    const newItems = [...items];
    newItems[index][field] =
      field === "quantity" || field === "amount" || field === "discount"
        ? Number(value)
        : value;
    setItems(newItems);
  };

  // Summary
  const subtotal = items.reduce((sum, i) => sum + i.quantity * i.amount, 0);
  const totalDiscount = items.reduce((sum, i) => sum + i.discount, 0);
  const total = subtotal - totalDiscount;

  // Handle submit
  async function handleSubmit(e) {
    e.preventDefault();
    if (!patient) {
      toast.error("Please fetch patient details first");
      return;
    }
    if (items.length === 0) {
      toast.error("Please add at least one item");
      return;
    }

    setLoadingInvoice(true);
    try {
      const res = await fetch("/api/admin/invoice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          patientId,
          items,
          total,
          paymentMethod,
          doctor,
        }),
      });

      const result = await res.json();
      console.log(result);
      if (!res.ok)
        throw new Error(result.error || "Failed to generate invoice");

      toast.success("Invoice generated successfully!");
       window.open(`/api/admin/invoice/${result.invoice._id}`, "_blank")
;
      setItems([{ description: "", quantity: 1, amount: 0, discount: 0 }]);
      setPatient(null);
      setPatientId("");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoadingInvoice(false);
    }
  }

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <Toaster position="top-right" reverseOrder={false} />
      <div className="max-w-4xl mx-auto bg-white shadow-md rounded-lg p-6">
        <h1 className="text-2xl font-bold text-purple-700 mb-6">
          Generate Invoice
        </h1>

        {/* Patient ID Fetch */}
        <div className="flex gap-2 mb-6">
          <input
            type="text"
            placeholder="Enter Patient ID"
            value={patientId}
            onChange={(e) => setPatientId(e.target.value)}
            className="flex-1 px-3 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-purple-500"
          />
          <button
            type="button"
            onClick={fetchPatient}
            disabled={loadingPatient}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
          >
            {loadingPatient ? "Fetching..." : "Fetch"}
          </button>
        </div>

        {/* Autofilled Patient Details (as readonly fields) */}
        {patient && (
          <div className="bg-gray-100 p-4 rounded-lg mb-6 space-y-3">
            <h2 className="font-semibold text-gray-700 mb-2">
              Patient Details
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                value={patient.patientId}
                readOnly
                className="px-3 py-2 border rounded-lg bg-gray-200"
                placeholder="Patient ID"
              />
              <input
                type="text"
                value={`${patient.firstName} ${patient.lastName}`}
                readOnly
                className="px-3 py-2 border rounded-lg bg-gray-200"
                placeholder="Patient Name"
              />
              <input
                type="text"
                value={patient.age}
                readOnly
                className="px-3 py-2 border rounded-lg bg-gray-200"
                placeholder="Age"
              />
              <input
                type="text"
                value={patient.gender}
                readOnly
                className="px-3 py-2 border rounded-lg bg-gray-200"
                placeholder="Gender"
              />
              <input
                type="text"
                value={patient.contactNumber}
                readOnly
                className="px-3 py-2 border rounded-lg bg-gray-200"
                placeholder="Contact Number"
              />
              <input
                type="text"
                value={doctor}
                onChange={(e) => setDoctor(e.target.value)}
                className="px-3 py-2 border rounded-lg bg-gray-200"
                placeholder="Doctor"
              />
            </div>
            <input
              type="text"
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value)}
              className="px-3 py-2 border rounded-lg bg-gray-200"
              placeholder="Payment Method"
            />
          </div>
        )}

        {/* Invoice Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Items */}
          <div>
            <h2 className="text-lg font-semibold text-gray-800 mb-2">
              Invoice Items
            </h2>
            <div className="space-y-3">
              {items.map((item, index) => (
                <div
                  key={index}
                  className="grid grid-cols-1 sm:grid-cols-5 gap-3 items-center"
                >
                  <input
                    type="text"
                    placeholder="Description"
                    value={item.description}
                    onChange={(e) =>
                      updateItem(index, "description", e.target.value)
                    }
                    required
                    className="px-3 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-purple-500"
                  />
                  <input
                    type="number"
                    placeholder="Quantity"
                    value={item.quantity}
                    onChange={(e) =>
                      updateItem(index, "quantity", e.target.value)
                    }
                    min="1"
                    className="px-3 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-purple-500"
                  />
                  <input
                    type="number"
                    placeholder="Price"
                    value={item.amount}
                    onChange={(e) =>
                      updateItem(index, "amount", e.target.value)
                    }
                    min="0"
                    className="px-3 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-purple-500"
                  />
                  <input
                    type="number"
                    placeholder="Discount"
                    value={item.discount}
                    onChange={(e) =>
                      updateItem(index, "discount", e.target.value)
                    }
                    min="0"
                    className="px-3 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-purple-500"
                  />
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-gray-700">
                      ₹{item.quantity * item.amount - item.discount}
                    </span>
                    {items.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeItem(index)}
                        className="ml-2 text-red-600 hover:text-red-800"
                      >
                        ✕
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={addItem}
              className="mt-3 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
            >
              + Add Item
            </button>
          </div>

          {/* Summary */}
          <div className="bg-gray-100 p-4 rounded-lg">
            <div className="flex justify-between text-gray-700">
              <span>Subtotal:</span>
              <span>₹{subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-700">
              <span>Total Discount:</span>
              <span>- ₹{totalDiscount.toFixed(2)}</span>
            </div>
            <div className="flex justify-between font-bold text-lg text-gray-900">
              <span>Total:</span>
              <span>₹{total.toFixed(2)}</span>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loadingInvoice}
            className="w-full py-3 px-4 rounded-lg text-white font-medium 
              bg-green-600 hover:bg-green-700 focus:outline-none 
              focus:ring-2 focus:ring-offset-2 focus:ring-green-500
              disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loadingInvoice ? "Generating..." : "Generate Invoice"}
          </button>
        </form>
      </div>
    </div>
  );
}
