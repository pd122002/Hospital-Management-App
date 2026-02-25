"use client";
import { useRouter } from "next/navigation";
export default function ErrorModal({ message, onClose }) {
  const router = useRouter();
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black bg-opacity-40 z-40"></div>

      {/* Modal Content */}
      <div className="relative z-50 bg-white rounded-xl px-6 pt-5 pb-4 text-left 
                      overflow-hidden shadow-xl transform transition-all 
                      sm:my-8 sm:max-w-md sm:w-full sm:p-6">
        <div className="sm:flex sm:items-start">
          {/* ⚠️ Warning Icon */}
          <div className="mx-auto flex-shrink-0 flex items-center justify-center 
                          h-12 w-12 rounded-full bg-yellow-100 sm:mx-0 sm:h-10 sm:w-10">
            <svg
              className="h-6 w-6 text-yellow-600"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 9v2m0 4h.01M12 5.5l7 13H5l7-13z"
              />
            </svg>
          </div>

          {/* Text */}
          <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left">
            <h3 className="text-lg leading-6 font-semibold text-gray-900">
              Something went wrong
            </h3>
            <div className="mt-2">
              <p className="text-sm text-gray-600">{message}</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-5 sm:mt-4 sm:flex sm:flex-row-reverse">
          <button
            type="button"
            onClick={()=>router.push(onClose)}
            className="inline-flex justify-center w-full rounded-md border border-transparent 
                       px-4 py-2 bg-yellow-600 text-base font-medium text-white shadow-sm 
                       hover:bg-yellow-500 focus:outline-none focus:ring-2 focus:ring-offset-2 
                       focus:ring-yellow-400 sm:ml-3 sm:w-auto sm:text-sm"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
