"use client";
import { useState, useEffect } from "react";

export default function StatFilter() {
  const [activeFilter, setActiveFilter] = useState("today");
   const [stats, setStats] = useState({
    totalAppointments: 0,
    pendingAppointments: 0,
    completedAppointments: 0,
    totalRevenue: 0,
  });

 const fetchStats = async (filterKey) => {
    try {
      const res = await fetch(`/api/getstats?filter=${filterKey}`);
      const data = await res.json();
      setStats(data);
    } catch (error) {
      console.error("Error fetching stats:", error);
    }
  };

  useEffect(() => {
    fetchStats(activeFilter);
  }, [activeFilter]);

  const filters = [
    { key: "today", label: "Today" },
    { key: "week", label: "This Week" },
    { key: "month", label: "This Month" },
  ];

  return (
    <div>
      <div className="flex flex-wrap items-center">
        {filters.map((filter) => (
          <button
            key={filter.key}
            type="button"
            onClick={() => setActiveFilter(filter.key)}
          >
            <span
              className={`inline-flex py-0.5 px-3 items-center justify-between text-xs capitalize border border-gray-400 rounded-full mb-2 mr-2
                ${
                  activeFilter === filter.key
                    ? "bg-blue-600 text-white border-blue-600"
                    : "bg-white text-primary hover:bg-gray-100"
                }`}
            >
              <span className="capitalize lg:inline leading-5">{filter.label}</span>
            </span>
          </button>
        ))}
      </div>

      {/* Show Appointments */}
      <div className="mt-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    <div className="bg-white p-6 rounded-lg shadow-md">
                      <p className="text-sm text-gray-500">Total Users</p>
                      <h2 className="text-3xl font-bold text-purple-700 mt-2">{stats.completedAppointments}</h2>
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow-md">
                      <p className="text-sm text-gray-500">Revenue</p>
                      <h2 className="text-3xl font-bold text-green-600 mt-2">
                        $24,500
                      </h2>
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow-md">
                      <p className="text-sm text-gray-500">Total Appointment</p>
                      <h2 className="text-3xl font-bold text-blue-600 mt-2">{stats.totalAppointments}</h2>
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow-md">
                      <p className="text-sm text-gray-500">Pending Appointment</p>
                      <h2 className="text-3xl font-bold text-red-500 mt-2">{stats.pendingAppointments}</h2>
                    </div>
                  </div>
      </div>
    </div>
  );
}
