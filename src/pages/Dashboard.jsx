import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate, Navigate } from "react-router-dom";

import Navbar from "../components/Navbar";
import { getTodos } from "../api/todoApi";

function Dashboard() {
  const user = useSelector((state) => state.auth.user);
  const navigate = useNavigate();

  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  useEffect(() => {
    if (user?.id) loadTodos();
  }, [user?.id]);

  const loadTodos = async () => {
    try {
      setLoading(true);

      const data = await getTodos();

      const userTodos = data.filter(
        (t) => String(t.userId) === String(user.id)
      );

      const sorted = userTodos.sort(
        (a, b) =>
          new Date(b.createdAt || 0) -
          new Date(a.createdAt || 0)
      );

      setTodos(sorted);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const total = todos.length;
  const completed = todos.filter(t => t.status === "Completed").length;
  const pending = total - completed;

  return (
    <div className="min-h-screen bg-gray-100">


      <div className="max-w-6xl mx-auto px-6 py-8 space-y-8">

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Dashboard
            </h1>

          </div>

          <button
            onClick={() => navigate("/todos")}
            className="bg-black text-white px-5 py-2 rounded-lg hover:bg-gray-800 transition"
          >
            Go to Todos
          </button>

        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

          <div className="bg-white rounded-xl shadow-sm p-6 border">
            <p className="text-gray-500 text-sm">Total Todos</p>
            <h2 className="text-3xl font-bold mt-2">{total}</h2>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border">
            <p className="text-gray-500 text-sm">Completed</p>
            <h2 className="text-3xl font-bold mt-2 text-green-600">
              {completed}
            </h2>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border">
            <p className="text-gray-500 text-sm">Pending</p>
            <h2 className="text-3xl font-bold mt-2 text-yellow-500">
              {pending}
            </h2>
          </div>

        </div>

        {loading && (
          <div className="bg-white p-6 rounded-xl border shadow-sm">
            <p className="text-gray-500">Loading your data...</p>
          </div>
        )}

      </div>
    </div>
  );
}

export default Dashboard;