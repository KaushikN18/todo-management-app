import {
  FiCheckCircle,
  FiCircle,
  FiTrash2,
} from "react-icons/fi";

function TodoItem({ todo, onToggle, onDelete }) {
  const handleDelete = () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this todo?"
    );

    if (confirmed) {
      onDelete(todo.id);
    }
  };

  return (
    <div className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 transition hover:shadow-md">
      <div className="flex min-w-0 flex-1 items-center gap-4">
        <button
          onClick={() => onToggle(todo)}
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition ${
            todo.completed
              ? "text-green-600"
              : "text-orange-500"
          }`}
          title="Change status"
        >
          {todo.completed ? (
            <FiCheckCircle className="text-2xl" />
          ) : (
            <FiCircle className="text-2xl" />
          )}
        </button>

        <div className="min-w-0">
          <h3
            className={`truncate font-semibold ${
              todo.completed
                ? "text-slate-400 line-through"
                : "text-slate-800"
            }`}
          >
            {todo.title}
          </h3>

          <p className="mt-1 text-sm text-slate-500">
            Todo ID: {todo.id}
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-3">
        <span
          className={`rounded-full px-3 py-1 text-sm font-semibold ${
            todo.completed
              ? "bg-green-100 text-green-700"
              : "bg-orange-100 text-orange-700"
          }`}
        >
          {todo.completed ? "Completed" : "Pending"}
        </span>

        <button
          onClick={handleDelete}
          className="flex h-9 w-9 items-center justify-center rounded-lg text-red-500 transition hover:bg-red-50 hover:text-red-700"
          title="Delete todo"
        >
          <FiTrash2 className="text-lg" />
        </button>
      </div>
    </div>
  );
}

export default TodoItem;