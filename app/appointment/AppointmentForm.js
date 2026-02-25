"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";


export default function AppointmentForm() {
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  
  const router = useRouter();

  async function onSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setErrors({});

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      const res = await fetch("/api/appointment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (!res.ok) {
        if (result.errors) {
          setErrors(result.errors);
          toast.error("Please correct the highlighted fields.");
        } else {
          toast.error(result.error || "Something went wrong");
        }
      } else {
        toast.success(result.message || "Appointment booked successfully!");
        setTimeout(() => router.back(), 1200);
      }
    } catch (err) {
      toast.error("Failed to connect to server.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      
      <div className="flex w-full lg:w-1/2 items-center justify-center px-6 py-12">
    
        <div className="w-full max-w-xl bg-white shadow-lg rounded-xl p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            Book Appointment
          </h2>

          <form onSubmit={onSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <InputField
                label="First Name"
                name="firstName"
                required
                error={errors.firstName}
              />
              <InputField
                label="Last Name"
                name="lastName"
                error={errors.lastName}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <InputField
                label="Phone Number"
                name="contactNumber"
                required
                error={errors.contactNumber}
              />
              <InputField
                label="Age"
                name="age"
                type="number"
                required
                error={errors.age}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <SelectField
                label="Doctor"
                name="doctor"
                options={["Dr. Ashish", "Dr. Gaurav", "Dr. Priya"]}
                error={errors.doctor}
              />
              <SelectField
                label="Gender"
                name="gender"
                options={["Male", "Female", "Other"]}
                error={errors.gender}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <InputField
                label="Preferred Date"
                name="date"
                type="date"
                required
                error={errors.date}
              />
              <SelectField
                label="Preferred Time"
                name="time"
                options={["Morning", "Forenoon", "Afternoon", "Evening"]}
                error={errors.time}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-4 rounded-lg text-white font-medium 
                bg-blue-600 hover:bg-blue-700 focus:outline-none 
                focus:ring-2 focus:ring-offset-2 focus:ring-blue-500
                disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Booking..." : "Book Appointment"}
            </button>
          </form>
        </div>
      </div>
    </>
  );
}

function InputField({ label, name, type = "text", required, error }) {
  return (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-gray-700">
        {label}
      </label>
      <input
        type={type}
        name={name}
        id={name}
        required={required}
        className={`mt-1 block w-full px-3 py-2 border rounded-lg shadow-sm sm:text-sm
          focus:outline-none focus:ring-2 
          ${
            error
              ? "border-red-500 focus:ring-red-500 focus:border-red-500"
              : "border-gray-300 focus:ring-blue-500 focus:border-blue-500"
          }`}
      />
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
}

function SelectField({ label, name, options = [], error }) {
  return (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-gray-700">
        {label}
      </label>
      <select
        id={name}
        name={name}
        className={`mt-1 block w-full px-3 py-2 border rounded-lg shadow-sm sm:text-sm 
          focus:outline-none focus:ring-2 
          ${
            error
              ? "border-red-500 focus:ring-red-500 focus:border-red-500"
              : "border-gray-300 focus:ring-blue-500 focus:border-blue-500"
          }`}
      >
        <option value="">Select</option>
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
}
