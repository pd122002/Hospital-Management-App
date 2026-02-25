"use client";
import { useEffect } from "react";

export default function SuccessModal({
  message = "Operation completed successfully!",
  autoRedirect = false,
  redirectAfter = 2000,
  onClose,
}) {
  useEffect(() => {
    if (autoRedirect) {
      const timer = setTimeout(() => {
        if (onClose) onClose();
      }, redirectAfter);
      return () => clearTimeout(timer);
    }
  }, [autoRedirect, redirectAfter, onClose]);

  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center bg-white bg-opacity-40">
      <div className="bg-bage-300 rounded-lg shadow-lg p-6 text-center max-w-sm w-full relative">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-gray-500 hover:text-gray-800"
        >
          ✕
        </button>

        {/* Check Icon */}
        <div className="flex items-center justify-center w-12 h-12 mx-auto rounded-full bg-green-100">
          <svg
            className="w-6 h-6 text-green-600"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>

        {/* Success Text */}
        <h3 className="mt-4 text-lg font-semibold text-gray-900">{message}</h3>
        {autoRedirect && (
          <p className="mt-2 text-sm text-gray-500">
            Redirecting...
          </p>
        )}
      </div>
    </div>
  );
}
