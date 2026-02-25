"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Users, Package, Pill } from "lucide-react";

export default function AdminSidePanel() {
  const pathname = usePathname();

  const navItems = [
    { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
    { name: "Patient List", href: "/admin/patientList", icon: Users },
    { name: "Add Product", href: "/admin/add-product", icon: Package },
    { name: "Add Medicine", href: "/admin/medicines", icon: Pill },
  ];

  return (
    <aside className="w-64 bg-white shadow-md fixed h-full flex flex-col">
      <div className="p-6 font-bold text-purple-700 text-2xl border-b">
        AdminPanel
      </div>

      <nav className="mt-4 flex-1">
        {navItems.map((item) => {
          const active = pathname === item.href;
          const Icon = item.icon;

          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center gap-3 py-3 px-6 rounded-lg transition-colors ${
                active
                  ? "bg-purple-600 text-white font-semibold"
                  : "text-gray-700 hover:bg-purple-100"
              }`}
            >
              <Icon size={18} />
              {item.name}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
