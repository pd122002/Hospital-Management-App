"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import SuccessModal from "@/components/modals/SuccessModal";
import ErrorModal from "@/components/modals/ErrorModal";
import Loader from "@/components/Loader";

export default function AddPatientForm({ appointmentId }) {
  const [data, setData] = useState({
    firstName: "",
    lastName: "",
    age: "",
    gender: "",
    contactNumber: "",
    address: {
      street: "",
      city: "Prayagraj",
      state: "Uttar Pradesh",
      pincode: "212305",
    },
    appointmentId
  });
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showError, setShowError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const router = useRouter();

  async function fetchPatientData() {
    const res = await fetch(`/api/appointment/${appointmentId}`);
    const json = await res.json();
    setData((prev) => ({ ...prev, ...json }));
  }

  useEffect(() => {
    if (appointmentId) fetchPatientData();
  }, [appointmentId]);

  function handleChange(e) {
    const { id, value, name } = e.target;

    if (["street", "city", "state", "pincode"].includes(name)) {
      setData((prev) => ({
        ...prev,
        address: {
          ...prev.address,
          [name]: value,
        },
      }));
    } else {
      setData((prev) => ({
        ...prev,
        [id]: value,
      }));
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);

    async function addPatient() {
      try {
        const res = await fetch("/api/patient", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });
        const patientInfo = await res.json();
        console.log(patientInfo)

        if (res.ok) {
          setShowSuccess(true);
          // auto-redirect after 2s
          setTimeout(() => {
            setShowSuccess(false);
            router.push("/admin");
          }, 2000);
        } else {
          setErrorMessage(patientInfo.error || "Failed to add patient.");
          setShowError(true);
        }
      } catch (error) {
        setErrorMessage("An error occurred while adding the patient.");
        setShowError(true);
      } finally {
        setLoading(false);
      }
    }
    addPatient();
  }

  return (
    <section className="bg-white dark:bg-gray-900 relative flex-1">
      <div className="max-w-2xl px-4 py-8 mx-auto lg:py-16 relative">
        <h2 className="mb-4 text-xl font-bold text-gray-900 dark:text-white">
          Add Patient
        </h2>

        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 mb-4 sm:grid-cols-2 sm:gap-6 sm:mb-5">
            {/* First Name */}
            <div className="w-full">
              <label
                htmlFor="firstName"
                className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
              >
                First Name
              </label>
              <input
                type="text"
                id="firstName"
                value={data.firstName}
                onChange={handleChange}
                placeholder="First Name"
                required
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg 
                focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5"
              />
            </div>

            {/* Last Name */}
            <div className="w-full">
              <label
                htmlFor="lastName"
                className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
              >
                Last Name
              </label>
              <input
                type="text"
                id="lastName"
                value={data.lastName}
                onChange={handleChange}
                placeholder="Last Name"
                required
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg 
                focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5"
              />
            </div>

            {/* Contact Number */}
            <div className="w-full">
              <label
                htmlFor="contactNumber"
                className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
              >
                Contact Number
              </label>
              <input
                type="text"
                id="contactNumber"
                value={data.contactNumber}
                onChange={handleChange}
                placeholder="Contact Number"
                required
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg 
                focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5"
              />
            </div>

            {/* Age */}
            <div className="w-full">
              <label
                htmlFor="age"
                className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
              >
                Age
              </label>
              <input
                type="text"
                id="age"
                value={data.age}
                onChange={handleChange}
                placeholder="Age"
                required
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg 
                focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5"
              />
            </div>

            {/* Gender */}
            <div className="w-full">
              <label
                htmlFor="gender"
                className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
              >
                Gender
              </label>
              <input
                type="text"
                id="gender"
                value={data.gender}
                onChange={handleChange}
                placeholder="Gender"
                required
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg 
                focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5"
              />
            </div>

            {/* Address Section */}
            <div className="col-span-2 text-sm font-medium text-gray-900 dark:text-white">
              Address
            </div>

            <div>
              <label
                htmlFor="street"
                className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
              >
                Street
              </label>
              <input
                type="text"
                name="street"
                id="street"
                value={data.address.street}
                onChange={handleChange}
                placeholder="Ramnagar"
                required
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg 
                focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5"
              />
            </div>

            <div>
              <label
                htmlFor="city"
                className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
              >
                City
              </label>
              <input
                type="text"
                name="city"
                id="city"
                value={data.address.city}
                onChange={handleChange}
                placeholder="Prayagraj"
                required
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg 
                focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5"
              />
            </div>

            <div>
              <label
                htmlFor="state"
                className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
              >
                State
              </label>
              <input
                type="text"
                name="state"
                id="state"
                value={data.address.state}
                onChange={handleChange}
                placeholder="Uttar Pradesh"
                required
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg 
                focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5"
              />
            </div>

            <div>
              <label
                htmlFor="pincode"
                className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
              >
                Pincode
              </label>
              <input
                type="text"
                name="pincode"
                id="pincode"
                value={data.address.pincode}
                onChange={handleChange}
                placeholder="212305"
                required
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg 
                focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5"
              />
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex items-center space-x-4">
            <button
              type="submit"
              disabled={loading}
              className="text-white w-60 cursor-pointer bg-purple-700 hover:bg-purple-800 
              focus:ring-4 focus:outline-none focus:ring-primary-300 font-medium rounded-lg 
              text-sm px-5 py-2.5 text-center"
            >
              {loading ? "Adding..." : "Add Patient"}
            </button>
          </div>
        </form>

        {/* Loader Overlay (only over this content area) */}
        {loading && <Loader message="Adding patient..." />}

        {/* Success Modal */}
        {showSuccess && (
          <SuccessModal
            message="Patient added successfully!"
            autoRedirect={true}
            redirectAfter={2000}
            onClose={() => {
              setShowSuccess(false);
              router.push("/admin");
            }}
          />
        )}
        {showError && (
          <ErrorModal
            message={errorMessage}
            onClose={'/admin'}
          />
        )}
      </div>
    </section>
  );
}
