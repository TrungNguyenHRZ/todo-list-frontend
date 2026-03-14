import { useThemeStore } from "../store/themeStore";

export default function Sidebar() {
  const toggleTheme = useThemeStore((s) => s.toggleTheme);

  return (
    <aside className="w-64 border-r border-gray-200 dark:border-gray-700 p-4 flex flex-col">
      <h2 className="text-xl font-bold mb-6">Your Projects</h2>

      <div className="flex-1">
        <p className="text-sm text-gray-500">No projects yet</p>
      </div>

      <button
        onClick={toggleTheme}
        className="mt-auto bg-gray-200 dark:bg-gray-700 px-3 py-2 rounded"
      >
        Toggle Theme
      </button>
    </aside>
  );
}
