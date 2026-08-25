import {
  FiList,
  FiCheckCircle,
  FiClock,
} from "react-icons/fi";

function TodoStats({ todos }) {
  const total = todos.length;
  const completed = todos.filter((todo) => todo.completed).length;
  const pending = total - completed;

  const stats = [
    {
      title: "Total Todos",
      value: total,
      icon: <FiList />,
      color: "text-indigo-600",
      bg: "bg-indigo-50",
    },
    {
      title: "Completed",
      value: completed,
      icon: <FiCheckCircle />,
      color: "text-green-600",
      bg: "bg-green-50",
    },
    {
      title: "Pending",
      value: pending,
      icon: <FiClock />,
      color: "text-orange-500",
      bg: "bg-orange-50",
    },
  ];

  return (
    <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
      {stats.map((stat) => (
        <div
          key={stat.title}
          className="rounded-2xl bg-white p-5 shadow-sm"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">
                {stat.title}
              </p>

              <h3 className="mt-2 text-3xl font-bold text-slate-800">
                {stat.value}
              </h3>
            </div>

            <div
              className={`flex h-12 w-12 items-center justify-center rounded-xl text-2xl ${stat.bg} ${stat.color}`}
            >
              {stat.icon}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default TodoStats;