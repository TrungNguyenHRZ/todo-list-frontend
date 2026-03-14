import { Outlet } from "react-router-dom";
import { useState } from "react";
import Sidebar from "./Sidebar";

export default function Layout() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex h-screen">
      <Sidebar mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />

      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 bg-black/40 z-30 md:hidden"
        />
      )}

      <div className="flex-1 overflow-y-auto p-6">
        <button
          onClick={() => setMobileOpen(true)}
          className="md:hidden mb-4 px-3 py-2 bg-gray-200 rounded"
        >
          ☰ Menu
        </button>

        <Outlet />
      </div>
    </div>
  );
}
