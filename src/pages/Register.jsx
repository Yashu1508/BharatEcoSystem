import React, { useState } from "react";
import { Link } from "react-router-dom";

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "Founder",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(
      `Registered as ${formData.role}!\nName: ${formData.name}\nEmail: ${formData.email}`
    );
    // Here you can send data to backend
  };

  return (
    <div className="min-h-screen bg-[var(--color-minsk-50)] flex items-center justify-center py-12 px-6">
      <div className="w-full max-w-lg bg-white p-10 rounded-2xl shadow-xl">
        <h2 className="text-3xl font-bold text-center text-[var(--color-minsk-900)]">
          Create Your Bharat-ID
        </h2>
        <p className="text-center text-gray-600 mt-2">
          Register to join India's startup ecosystem and connect with investors,
          mentors, and partners.
        </p>

        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Full Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              className="w-full border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[var(--color-minsk-500)]"
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className="w-full border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[var(--color-minsk-500)]"
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              className="w-full border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[var(--color-minsk-500)]"
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">Role</label>
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              className="w-full border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[var(--color-minsk-500)]"
            >
              <option>Founder</option>
              <option>Investor</option>
              <option>Mentor</option>
              <option>Partner</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full bg-[var(--color-minsk-700)] text-white py-3 rounded-lg font-semibold hover:bg-[var(--color-minsk-800)] transition"
          >
            Register
          </button>
        </form>

        <p className="mt-4 text-center text-gray-500 text-sm">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-[var(--color-minsk-700)] font-medium hover:underline"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
