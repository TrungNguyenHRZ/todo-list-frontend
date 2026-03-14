import { Home, Folder } from "lucide-react";
import IconItem from "../components/ui/IconItem";

type Props = {
  mobileOpen: boolean;
  setMobileOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

export default function Sidebar({ mobileOpen, setMobileOpen }: Props) {
  return (
    <>
      {/* DESKTOP SIDEBAR */}
      <div className="hidden lg:flex w-64  p-4 flex-col bg-[#F1F5F9] border-r border-[#E2E8F0]">
        <h2 className="text-xl font-bold mb-6">To do app</h2>

        <div className="space-y-2">
          <button className="flex items-center gap-2 p-2 rounded hover:bg-gray-100">
            <Home size={20} />
            Home
          </button>

          <button className="flex items-center gap-2 p-2 rounded hover:bg-gray-100">
            <Folder size={20} />
            Projects
          </button>
        </div>
      </div>

      {/* TABLET SIDEBAR (icon only) */}
      <div className="hidden md:flex lg:hidden w-16 bg-[#F1F5F9] border-r border-[#E2E8F0] flex-col items-center py-4 space-y-4">
        <IconItem icon={<Home size={22} />} label="Home" />

        <IconItem icon={<Folder size={22} />} label="Projects" />
      </div>

      {/* MOBILE SIDEBAR */}
      <div
        className={`
          fixed top-0 left-0 h-full w-64 bg-white bg-[#F1F5F9] border-r border-[#E2E8F0]  p-4 z-40
          transform transition-transform duration-300
          ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
          md:hidden
        `}
      >
        <div className="flex justify-between">
          <h2 className="text-xl font-bold mb-6">To do app</h2>
          <button
            onClick={() => setMobileOpen(false)}
            className="mb-6 px-3 py-2 bg-gray-200 rounded"
          >
            Close
          </button>
        </div>

        <div className="space-y-2">
          <button className="flex items-center gap-2 p-2 rounded hover:bg-gray-100">
            <Home size={20} />
            Home
          </button>

          <button className="flex items-center gap-2 p-2 rounded hover:bg-gray-100">
            <Folder size={20} />
            Projects
          </button>
        </div>
      </div>
    </>
  );
}
