type Props = {
  icon: React.ReactNode;
  label: string;
};

export default function IconItem({ icon, label }: Props) {
  return (
    <div className="relative group flex justify-center">
      <button className="p-3 rounded hover:bg-gray-200">{icon}</button>

      <span
        className="
        absolute left-full ml-2
        top-1/2 -translate-y-1/2
        whitespace-nowrap
        bg-gray-900 text-white
        text-xs
        px-2 py-1
        rounded
        opacity-0
        group-hover:opacity-100
        transition
        pointer-events-none
        "
      >
        {label}
      </span>
    </div>
  );
}
