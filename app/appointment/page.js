import AppointmentForm from "@/app/appointment/AppointmentForm";

export default function AppointmentPage() {
    
  return (
 <div className="flex min-h-screen bg-gray-50">
 <div className="hidden lg:flex w-1/2 bg-blue-200 text-black items-center justify-center p-10">
        <div className="max-w-md">
          <h1 className="text-4xl font-bold mb-4">Welcome to Our Clinic</h1>
          <p className="text-lg mb-6">
            Book your appointment quickly and easily.  
            Choose your doctor, time slot, and we’ll confirm instantly.
          </p>
          <ul className="space-y-2 text-gray-500">
            <li>✔ Experienced Doctors</li>
            <li>✔ Easy Scheduling</li>
            <li>✔ Reliable Care</li>
          </ul>
        </div>
      </div>
  <AppointmentForm />
 </div>
);

}

