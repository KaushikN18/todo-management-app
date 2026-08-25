import { useEffect, useState } from "react";

import {
  getTodos,
  createTodo,
  updateTodo,
  deleteTodo,
} from "../api/todoService";

import Header from "../components/Header";
import TodoStats from "../components/TodoStats";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";
import TodoList from "../components/TodoList";
import EmptyState from "../components/EmptyState";
import SearchFilter from "../components/SearchFilter";
import TodoForm from "../components/TodoForm";

function Todos() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [visibleCount, setVisibleCount] = useState(10);

  const fetchTodos = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getTodos();
      setTodos(data);
    } catch (err) {
      setError("Failed to fetch todos. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTodo = async (title) => {
    try {
      setError("");

      const newTodo = await createTodo({
        title,
        completed: false,
        userId: 1,
      });

      const todoWithUniqueId = {
        ...newTodo,
        id: Date.now(),
      };

      setTodos((previousTodos) => [
        todoWithUniqueId,
        ...previousTodos,
      ]);

      setVisibleCount(10);
    } catch (err) {
      setError("Failed to create todo. Please try again.");
      throw err;
    }
  };

  const handleToggleTodo = async (todo) => {
    try {
      setError("");

      const updatedTodo = await updateTodo(todo.id, {
        completed: !todo.completed,
      });

      setTodos((previousTodos) =>
        previousTodos.map((item) =>
          item.id === todo.id
            ? {
                ...item,
                completed: updatedTodo.completed,
              }
            : item
        )
      );
    } catch (err) {
      setError("Failed to update todo. Please try again.");
    }
  };

  const handleDeleteTodo = async (id) => {
    try {
      setError("");

      await deleteTodo(id);

      setTodos((previousTodos) =>
        previousTodos.filter((todo) => todo.id !== id)
      );
    } catch (err) {
      setError("Failed to delete todo. Please try again.");
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  useEffect(() => {
    setVisibleCount(10);
  }, [search, filter]);

  const filteredTodos = todos.filter((todo) => {
    const matchesSearch = todo.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesFilter =
      filter === "all" ||
      (filter === "completed" && todo.completed) ||
      (filter === "pending" && !todo.completed);

    return matchesSearch && matchesFilter;
  });

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-6xl">
        <Header
          totalTodos={todos.length}
          onRefresh={fetchTodos}
          refreshing={loading}
        />

        <TodoStats todos={todos} />

        {loading && <Loading />}

        {!loading && error && (
          <ErrorMessage
            message={error}
            onRetry={fetchTodos}
          />
        )}

        {!loading && !error && (
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <div className="mb-5">
              <h2 className="text-lg font-bold text-slate-800">
                Todo List
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Showing {Math.min(visibleCount, filteredTodos.length)} of{" "}
                {filteredTodos.length} todos
              </p>
            </div>

            <TodoForm onCreate={handleCreateTodo} />

            <SearchFilter
              search={search}
              setSearch={setSearch}
              filter={filter}
              setFilter={setFilter}
            />

            {filteredTodos.length > 0 ? (
              <>
                <TodoList
                  todos={filteredTodos.slice(0, visibleCount)}
                  onToggle={handleToggleTodo}
                  onDelete={handleDeleteTodo}
                />

                {visibleCount < filteredTodos.length && (
                  <div className="mt-6 flex justify-center">
                    <button
                      onClick={() =>
                        setVisibleCount(
                          (previousCount) => previousCount + 10
                        )
                      }
                      className="rounded-xl bg-slate-800 px-6 py-3 font-semibold text-white transition hover:bg-slate-700"
                    >
                      Load More
                    </button>
                  </div>
                )}
              </>
            ) : (
              <EmptyState message="No todos match your search or filter." />
            )}
          </div>
        )}
      </div>
    </main>
  );
}

export default Todos;