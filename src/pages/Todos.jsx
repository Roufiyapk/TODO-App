import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { FaPlus, FaTrashAlt, FaEdit, FaClock } from "react-icons/fa";
import baseApi from "../api/baseApi";
import { toast } from "react-toastify";


function Todos() {
  const user = JSON.parse(localStorage.getItem("user"));

  const [todos, setTodos] = useState([]);

  const [heading, setHeading] = useState("");
  const [description, setDescription] = useState("");

  const [editingId, setEditingId] = useState(null);
  const [editHeading, setEditHeading] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [sort, setSort] = useState("latest");

  const [page, setPage] = useState(1);
  const limit = 5;

  const [showCreate, setShowCreate] = useState(false);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    const res = await baseApi.get(`/todos?userId=${user.id}`);
    setTodos(res.data.reverse());
  };

  const addTodo = async () => {
    if (!heading.trim()) return;

    const newTodo = {
      id: Date.now().toString(),
      userId: user.id,
      heading,
      description,
      status: "Pending",
      createdAt: new Date().toISOString(),
    };

    try {
      await baseApi.post("/todos", newTodo);

      setTodos((prev) => [newTodo, ...prev]);

      setHeading("");
      setDescription("");
      setShowCreate(false);
      setPage(1);

      toast.success("Todo added successfully!");
    } catch (err) {
      toast.error("Failed to add todo!");
    }
  }
  const deleteTodo = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this todo?"
    );

    if (!confirmDelete) return;

    const backup = todos;

    setTodos((prev) =>
      prev.filter((t) => t.id !== id)
    );

    try {
      await baseApi.delete(`/todos/${id}`);

      toast.success("Todo deleted successfully!");
    } catch (err) {
      setTodos(backup);

      toast.error("Failed to delete todo!");
    }
  };

  const toggleStatus = async (todo) => {
    const updated = {
      ...todo,
      status:
        todo.status === "Completed" ? "Pending" : "Completed",
    };

    setTodos((prev) =>
      prev.map((t) => (t.id === todo.id ? updated : t))
    );

    try {
      await baseApi.put(`/todos/${todo.id}`, updated);
    } catch (err) {
      setTodos((prev) =>
        prev.map((t) => (t.id === todo.id ? todo : t))
      );
    }
  };

  const startEdit = (todo) => {
    setEditingId(todo.id);
    setEditHeading(todo.heading);
    setEditDescription(todo.description);
  };

  const saveEdit = async (id) => {
    const original = todos.find((t) => t.id === id);

    const updated = {
      ...original,
      heading: editHeading,
      description: editDescription,
    };

    setTodos((prev) =>
      prev.map((t) => (t.id === id ? updated : t))
    );

    try {
      await baseApi.put(`/todos/${id}`, updated);
      setEditingId(null);
      toast.success("Todo updated successfully!");

    } catch (err) {
      setTodos((prev) =>
        prev.map((t) => (t.id === id ? original : t))
      );
      toast.error("Failed to update todo!");

    }
  };

  const filteredTodos = [...todos]
    .filter((t) => {
      if (filter === "All") return true;
      return t.status === filter;
    })
    .filter((t) => {
      const text = `${t.heading} ${t.description}`.toLowerCase();
      return text.includes(search.toLowerCase());
    })
    .sort((a, b) => {
      if (sort === "latest") {
        return new Date(b.createdAt) - new Date(a.createdAt);
      }

      if (sort === "oldest") {
        return new Date(a.createdAt) - new Date(b.createdAt);
      }

      if (sort === "alphabetical") {
        return a.heading.localeCompare(b.heading);
      }

      return 0;
    });

  const startIndex = (page - 1) * limit;
  const paginatedTodos = filteredTodos.slice(
    startIndex,
    startIndex + limit
  );

  const totalPages = Math.ceil(filteredTodos.length / limit);

  const formatDateTime = (iso) => {
    return new Date(iso).toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="min-h-screen bg-gray-100">

      <div className="max-w-2xl mx-auto p-4">
        <h1 className="text-3xl font-bold mb-4">Todos</h1>

        <button
          onClick={() => setShowCreate((p) => !p)}
          className="bg-gray-900 text-white px-4 py-2 rounded flex items-center gap-2 mb-4"
        >
          <FaPlus />
          Add Todo
        </button>

        {showCreate && (
          <div className="space-y-2 mb-6">
            <input
              value={heading}
              onChange={(e) => setHeading(e.target.value)}
              className="border p-2 w-full"
              placeholder="Heading"
            />

            <input
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="border p-2 w-full"
              placeholder="Description"
            />

            <button
              onClick={addTodo}
              className="bg-green-600 text-white px-4 py-2 rounded"
            >
              Save Todo
            </button>
          </div>
        )}

        <div className="flex flex-wrap gap-2 mb-4">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border p-2 flex-1"
            placeholder="Search todos..."
          />

          <select
            value={filter}
            onChange={(e) => {
              setFilter(e.target.value);
              setPage(1);
            }}
            className="border p-2"
          >
            <option value="All">All Todos</option>
            <option value="Pending">Pending Todos</option>
            <option value="Completed">Completed Todos</option>
          </select>

          <select
            value={sort}
            onChange={(e) => {
              setSort(e.target.value);
              setPage(1);
            }}
            className="border p-2"
          >
            <option value="latest">Latest First</option>
            <option value="oldest">Oldest First</option>
            <option value="alphabetical">Alphabetical Order</option>
          </select>
        </div>

        <div className="space-y-3">
          {paginatedTodos.map((todo) => (
            <div
              key={todo.id}
              className="bg-white p-3 rounded shadow"
            >
              <div className="flex justify-between">
                <div className="flex gap-3 items-start">
                  <input
                    type="checkbox"
                    checked={todo.status === "Completed"}
                    onChange={() => toggleStatus(todo)}
                  />

                  <div>
                    {editingId === todo.id ? (
                      <>
                        <input
                          value={editHeading}
                          onChange={(e) =>
                            setEditHeading(e.target.value)
                          }
                          className="border p-1 w-full mb-1"
                        />

                        <input
                          value={editDescription}
                          onChange={(e) =>
                            setEditDescription(e.target.value)
                          }
                          className="border p-1 w-full"
                        />
                      </>
                    ) : (
                      <>
                        <h3 className="font-bold">
                          {todo.heading}
                        </h3>

                        <p className="text-gray-600">
                          {todo.description}
                        </p>
                      </>
                    )}

                    <div className="flex items-center gap-2 text-gray-500 text-xs mt-1">
                      <FaClock />
                      <span>
                        {formatDateTime(todo.createdAt)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 items-start">
                  {editingId === todo.id ? (
                    <button
                      onClick={() => saveEdit(todo.id)}
                      className="text-green-600"
                    >
                      Save
                    </button>
                  ) : (
                    <FaEdit
                      className="cursor-pointer"
                      onClick={() => startEdit(todo)}
                    />
                  )}

                  <FaTrashAlt
                    className="text-red-500 cursor-pointer"
                    onClick={() => deleteTodo(todo.id)}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-6 gap-2">
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i}
              onClick={() => setPage(i + 1)}
              className={`px-3 py-1 border ${page === i + 1 ? "bg-black text-white" : ""
                }`}
            >
              {i + 1}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Todos;