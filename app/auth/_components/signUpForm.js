"use client";

import Link from "next/link";
import { redirect } from "next/navigation";
import { useState } from "react";

export default function SignUpForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const validate = () => {
    let newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }
    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Invalid email address";
    }
    if (!/^\d{10}$/.test(formData.mobile)) {
      newErrors.mobile = "Mobile number must be 10 digits";
    }
    if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const fetchData = async () => {
    setLoading(true);
    const response = await fetch("/api/auth/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    setLoading(false);

    if (response.status !== 201) {
      console.log(await response.json());
    } else {
      alert("Signup successful!");
      redirect("/auth/login");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validate()) {
      fetchData();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Errors */}
      {Object.values(errors).length > 0 && (
        <div className="p-2 text-sm text-red-600 bg-red-100 rounded-md">
          {Object.values(errors).map((err, i) => (
            <p key={i}>{err}</p>
          ))}
        </div>
      )}

      {/* Name */}
      <div className="flex items-center w-full border border-gray-300/50 bg-white/60 h-12 rounded-full px-4 gap-2 backdrop-blur-sm">
        <input
          type="text"
          name="name"
          placeholder="Enter your name"
          value={formData.name}
          onChange={handleChange}
          className="flex-1 bg-transparent text-gray-700 placeholder-gray-500 outline-none text-sm"
          required
        />
      </div>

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

      {/* Mobile */}
      <div className="flex items-center w-full border border-gray-300/50 bg-white/60 h-12 rounded-full px-4 gap-2 backdrop-blur-sm">
        <input
          type="tel"
          name="mobile"
          placeholder="Enter your mobile number"
          value={formData.mobile}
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

      {/* Button */}
      <button
        type="submit"
        disabled={loading}
        className="w-full h-11 rounded-full text-white bg-indigo-600 hover:bg-indigo-700 transition disabled:opacity-70"
      >
        {loading ? "Signing up..." : "Sign Up"}
      </button>

      <p className="text-gray-700 text-sm text-center">
        Already have an account?{" "}
        <Link href="/auth/login" className="text-indigo-600 hover:underline">
          Login
        </Link>
      </p>
    </form>
  );
}
