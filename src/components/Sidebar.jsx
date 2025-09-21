import React from "react";
import { NavLink } from "react-router-dom";

export default function Sidebar({ isSidebarOpen, setIsSidebarOpen }) {
  const sidebarItems = [
    { name: "🏠 Dashboard", path: "/dashboard" },
    { name: "📚 Books", path: "/books" },
    { name: "⚙️ Settings", path: "/settings" },
  ];

  return (
    <aside
      className={`fixed inset-y-0 left-0 w-64 bg-white border-r flex flex-col justify-between h-screen overflow-y-auto hide-scrollbar transform transition-transform duration-300 ease-in-out z-50
        ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"} 
        lg:translate-x-0 lg:static lg:w-64`}
    >
      <div className="p-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">Books</h1>
        <button
          className="text-2xl lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        >
          ×
        </button>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-3 overflow-y-auto hide-scrollbar">
        {sidebarItems.map((item, idx) => (
          <NavLink
            key={idx}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2 text-[16px] rounded-lg cursor-pointer ${
                isActive
                  ? "bg-[#1D26C1] text-white font-semibold"
                  : "text-gray-700 hover:bg-gray-100"
              }`
            }
            onClick={() => setIsSidebarOpen(false)} 
          >
            {item.name}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}