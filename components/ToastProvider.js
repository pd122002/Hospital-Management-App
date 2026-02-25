"use client";

import { Toaster, toast } from "react-hot-toast";
import ToastCard from "./ToastCard";

export default function ToasterProvider() {
  return (
    <Toaster
      containerClassName="
        md:!top-4 md:!right-4   
        !top-1/2 !left-1/2 !-translate-x-1/2 !-translate-y-1/2 
        md:!translate-x-0 md:!translate-y-0
      "
      position="top-right"
      toastOptions={{
        duration: 3000,
        success: {
          render: (t) => <ToastCard t={t} type="success" message={t.message} />,
        },
        error: {
          render: (t) => <ToastCard t={t} type="error" message={t.message} />,
        },
      }}
    />
  );
}
