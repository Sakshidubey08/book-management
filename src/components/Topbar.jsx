import React, { useState, useRef, useEffect } from "react";
import { IoMdNotificationsOutline } from "react-icons/io";
import { FaUserCircle } from "react-icons/fa";

export default function Topbar({ setIsSidebarOpen }) {
  const [showNotifications, setShowNotifications] = useState(false);
  const notificationRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.addEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="w-full bg-[#F6F6F6] h-16 border-b flex items-center justify-between px-4 sm:px-6">
      <div className="flex items-center gap-4">
        <button
          className="lg:hidden"
          onClick={() => setIsSidebarOpen((prev) => !prev)}
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M4 6h16M4 12h16m-7 6h7"
            />
          </svg>
        </button>
      </div>

      <div className="flex items-center gap-2 sm:gap-6">
        <div className="relative" ref={notificationRef}>
          <IoMdNotificationsOutline
            className="w-6 h-6 cursor-pointer text-gray-700"
            onClick={() => setShowNotifications(!showNotifications)}
          />
          {showNotifications && (
            <div className="absolute right-0 mt-2 w-48 sm:w-64 bg-[#5926E7] rounded-lg shadow-lg py-2 text-sm">
              <p className="px-4 py-2 text-white font-semibold">No new notifications</p>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 cursor-pointer">
          <FaUserCircle className="w-8 h-8 text-gray-500 rounded-full" />
          <span className="hidden md:block font-medium">Admin</span>
        </div>
      </div>
    </header>
  );
}