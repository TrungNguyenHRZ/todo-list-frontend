import { useState } from "react";
import SearchInput from "../components/ui/SearchInput";

export default function HomePage() {
  const [search, setSearch] = useState("");

  return (
    <div className="flex flex-col gap-6 justify-center items-center">
      <h1 className="text-3xl font-bold mb-6">
        Welcome to Project Todo Manager
      </h1>

      <div className="mb-6 w-[50%]">
        <SearchInput value={search} onChange={setSearch} />
      </div>

      <div className="border rounded-lg p-6 text-center w-[70%]">
        <p className="mb-4 text-gray-500">You don't have any projects yet.</p>

        <button className="bg-blue-500 text-white px-4 py-2 rounded">
          Create your first project
        </button>
      </div>
    </div>
  );
}
