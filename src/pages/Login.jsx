import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";

import baseApi from "../api/baseApi";
import { login } from "../redux/authSlice";

export default function Login() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await baseApi.get(
        `/users?email=${form.email}`
      );

      const users = res.data;

      if (users.length === 0) {
        toast.error("User not found");
        return;
      }

      const user = users[0];

      if (user.password !== form.password) {
        toast.error("Invalid password");
        return;
      }

      dispatch(login(user));

      toast.success("Login successful!");

      navigate("/dashboard");
    } catch (err) {
      console.log(err);
      toast.error("Something went wrong");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm p-6 bg-white border rounded shadow"
      >
        <h2 className="text-xl font-bold mb-4">
          Login
        </h2>

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="w-full border p-3 rounded mb-3"
          autoComplete="email"
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          className="w-full border p-3 rounded mb-3"
          autoComplete="current-password"
          required
        />

        <button
          type="submit"
          className="w-full bg-gray-900 text-white p-3 rounded"
        >
          Login
        </button>

        <p className="text-sm text-center mt-4">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="text-red-600 font-semibold"
          >
            Register
          </Link>
        </p>
      </form>
    </div>
  );
}