import { useState } from "react";
import { FiPlus } from "react-icons/fi";

function TodoForm({ onCreate }) {
  const [title, setTitle] = useState("");
  const [formError, setFormError] = useState("");
  const [creating, setCreating] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim()) {
      setFormError("Please enter a todo title.");
      return;
    }

    try {
      setCreating(true);
      setFormError("");

      await onCreate(title.trim());

      setTitle("");
    } catch (error) {
      setFormError("Failed to create todo. Please try again.");
    } finally {
      setCreating(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mb-6 rounded-xl border border-slate-200 bg-slate-50 p-4"
    >
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="flex-1">
          <input
            type="text"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              setFormError("");
            }}
            placeholder="What do you need to do?"
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          />

          {formError && (
            <p className="mt-2 text-sm font-medium text-red-500">
              {formError}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={creating}
          className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <FiPlus />

          {creating ? "Adding..." : "Add Todo"}
        </button>
      </div>
    </form>
  );
}

export default TodoForm;