import { Outlet } from "react-router-dom";
import { useDarkMode } from "../hooks/useDarkMode";
import Sidebar from "./Sidebar";

export default function Layout() {
  useDarkMode();

  return (
    <div className="flex h-screen">
      <Sidebar />

      <div className="flex-1 overflow-y-auto p-6">
        <Outlet />
      </div>
    </div>
  );
}
