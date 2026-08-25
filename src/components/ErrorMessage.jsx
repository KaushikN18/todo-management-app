import { FiAlertCircle } from "react-icons/fi";

function ErrorMessage({ message, onRetry }) {
  return (
    <div className="flex min-h-[400px] items-center justify-center">
      <div className="max-w-md rounded-2xl bg-white p-8 text-center shadow-sm">
        <FiAlertCircle className="mx-auto text-4xl text-red-500" />

        <h2 className="mt-4 text-xl font-bold text-slate-800">
          Something went wrong
        </h2>

        <p className="mt-2 text-slate-500">{message}</p>

        <button
          onClick={onRetry}
          className="mt-5 rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white transition hover:bg-indigo-700"
        >
          Try Again
        </button>
      </div>
    </div>
  );
}

export default ErrorMessage;