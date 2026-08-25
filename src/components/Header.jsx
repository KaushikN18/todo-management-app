import { FiCheckSquare, FiRefreshCw } from "react-icons/fi";

function Header({ totalTodos, onRefresh, refreshing }) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div className="mb-2 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-600 text-xl text-white shadow-lg">
            <FiCheckSquare />
          </div>

          <div>
            <h1 className="text-2xl font-bold text-slate-800 sm:text-3xl">
              Todo Management
            </h1>

            <p className="text-sm text-slate-500">
              Manage and organize all your daily tasks
            </p>
          </div>
        </div>

        <p className="text-sm font-medium text-slate-500">
          Total Todos:{" "}
          <span className="font-bold text-indigo-600">
            {totalTodos}
          </span>
        </p>
      </div>

      <button
        onClick={onRefresh}
        disabled={refreshing}
        className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        <FiRefreshCw className={refreshing ? "animate-spin" : ""} />

        {refreshing ? "Refreshing..." : "Refresh"}
      </button>
    </div>
  );
}

export default Header;