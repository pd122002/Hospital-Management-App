"use client";

import { motion } from "framer-motion";
import { XCircleIcon, CheckCircleIcon } from "@heroicons/react/24/outline";

export default function ToastCard({ t, type = "success", message }) {
  const isSuccess = type === "success";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.9 }}
      transition={{ duration: 0.25 }}
      className={`flex items-center gap-3 p-4 rounded-xl shadow-lg border
        ${isSuccess ? "bg-green-50 border-green-200" : "bg-red-50 border-red-200"}
      `}
    >
      {isSuccess ? (
        <CheckCircleIcon className="h-6 w-6 text-green-600" />
      ) : (
        <XCircleIcon className="h-6 w-6 text-red-600" />
      )}
      <p className="text-sm text-gray-800 font-medium">{message}</p>
    </motion.div>
  );
}
