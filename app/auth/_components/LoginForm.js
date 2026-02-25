"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import toast from "react-hot-toast";

export default function LoginForm() {
  const router = useRouter();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
       const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });
     const data = await response.json();
    if (!response.ok) {
      setError(data.error || "Login failed");
      setLoading(false);
      return;
    }

    else{
    toast.success(data.message || "Successfully logged in")
    router.refresh();
    }
    } catch (error) {
      setError("Something went wrong")
    }finally{
      setLoading(false)
      
    }

   
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Error */}
      {error && (
        <div className="p-2 text-sm text-red-600 bg-red-100 rounded-md">
          {error}
        </div>
      )}

      {/* Email */}
      <div className="flex items-center w-full border border-gray-300/50 bg-white/60 h-12 rounded-full px-4 gap-2 backdrop-blur-sm">
        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          value={formData.email}
          onChange={handleChange}
          className="flex-1 bg-transparent text-gray-700 placeholder-gray-500 outline-none text-sm"
          required
        />
      </div>

      {/* Password */}
      <div className="flex items-center w-full border border-gray-300/50 bg-white/60 h-12 rounded-full px-4 gap-2 backdrop-blur-sm">
        <input
          type="password"
          name="password"
          placeholder="Enter your password"
          value={formData.password}
          onChange={handleChange}
          className="flex-1 bg-transparent text-gray-700 placeholder-gray-500 outline-none text-sm"
          required
        />
      </div>

      <div className="flex justify-between items-center text-sm">
        <Link href="/auth/forgetPassword" className="text-indigo-600 hover:underline">
          Forgot password?
        </Link>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full h-11 rounded-full text-white bg-indigo-600 hover:bg-indigo-700 transition disabled:opacity-70"
      >
        {loading ? "Logging in..." : "Login"}
      </button>

      <p className="text-gray-700 text-sm text-center">
        Don’t have an account?{" "}
        <Link href="/auth/register" className="text-indigo-600 hover:underline">
          Sign up
        </Link>
      </p>
    </form>
  );
}
