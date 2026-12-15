import React from "react";

export default function AdminDashboardLoading() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="h-20 rounded-2xl bg-white border border-[#E8DDCC]" />
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="h-28 rounded-2xl bg-white border border-[#E8DDCC]"
          />
        ))}
      </div>
      <div className="h-72 rounded-2xl bg-white border border-[#E8DDCC]" />
    </div>
  );
}
