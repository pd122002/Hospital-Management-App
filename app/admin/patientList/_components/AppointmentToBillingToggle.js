"use client";

import { useState } from "react";
import AppointmentList from "../../_components/AppointmentList";
import BillingList from "./BillingList";

export default function AppointmentToBillingToggle({
  appointmentData,
  billingData,
  patientId,
}) {
  const [activeTab, setActiveTab] = useState("appointments"); // default tab

  return (
    <div className="p-6 bg-gray-50 rounded-lg shadow-md">
      {/* Tabs */}
      <div className="flex gap-4 border-b pb-2 mb-4">
        <button
          onClick={() => setActiveTab("appointments")}
          className={`px-4 py-2 rounded-md font-medium transition ${
            activeTab === "appointments"
              ? "bg-purple-600 text-white shadow"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
        >
          Appointments
        </button>
        <button
          onClick={() => setActiveTab("billing")}
          className={`px-4 py-2 rounded-md font-medium transition ${
            activeTab === "billing"
              ? "bg-green-600 text-white shadow"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
        >
          Billing
        </button>
      </div>

      {/* Content */}
      {activeTab === "appointments" ? (
        <AppointmentList
          initialData={appointmentData}
          compact={true}
        />
      ) : (
        <BillingList />
      )}
    </div>
  );
}
