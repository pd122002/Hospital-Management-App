"use client";
import { useState } from "react";
import toast from "react-hot-toast";

export default function ForgotPasswordOTP() {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const requestOtp = async () => {
    try {
        const res = await fetch("/api/auth/repquest-otp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    const data = await res.json();
    
    
    if (res.ok){
        setMessage(data.message);
        toast.success(message)
        setEmail(data.email)
        setStep(2);
    }else{
        setMessage(data.message)
        toast.error(message);
    }
    } catch (error) {
        toast,error("something went wrong please try again")
    }
  };

  const resetPassword = async () => {
    const res = await fetch("/api/auth/reset-with-otp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, otp, password }),
    });
    const data = await res.json();
    setMessage(data.message);
    if (res.ok) setStep(3);
  };

  return (
    <div className="max-w-md mx-auto mt-10 space-y-5">
      {step === 1 && (
        <>
          <h2>Forgot Password</h2>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border w-full p-2 rounded"
          />
          <button onClick={requestOtp} className="w-full bg-indigo-600 text-white py-2 rounded">
            Send OTP
          </button>
        </>
      )}

      {step === 2 && (
        <>
          <h2>Verify OTP & Reset</h2>
          <input
            type="text"
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            className="border w-full p-2 rounded"
          />
          <input
            type="password"
            placeholder="New Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border w-full p-2 rounded"
          />
          <button onClick={resetPassword} className="w-full bg-indigo-600 text-white py-2 rounded">
            Reset Password
          </button>
        </>
      )}

      {step === 3 && <p className="text-green-600">✅ Password reset successful!</p>}
      {message && <p className="text-gray-600">{message}</p>}
    </div>
  );
}
