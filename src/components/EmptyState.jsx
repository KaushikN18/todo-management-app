import { FiClipboard } from "react-icons/fi";

function EmptyState({ message = "No todos available." }) {
  return (
    <div className="flex min-h-[300px] items-center justify-center">
      <div className="text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 text-3xl text-slate-400">
          <FiClipboard />
        </div>

        <h2 className="mt-4 text-xl font-bold text-slate-700">
          No Todos Found
        </h2>

        <p className="mt-2 text-slate-500">
          {message}
        </p>
      </div>
    </div>
  );
}

export default EmptyState;