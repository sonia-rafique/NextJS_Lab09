"use client";

import { signOut } from "next-auth/react";

export function LogoutButton() {
  const handleLogout = async () => {
    try {
      await signOut({ callbackUrl: "/" });
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <button
      onClick={handleLogout}
      className="
        px-5 py-2 
        bg-gradient-to-r from-purple-500 to-indigo-600 
        text-white font-medium text-sm 
        rounded-lg shadow-md 
        hover:scale-105 hover:shadow-xl 
        focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-offset-1 
        transition-all duration-300
      "
    >
      Logout
    </button>
  );
}
