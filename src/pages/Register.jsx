import React, { useState } from "react";
import { useLocation } from "react-router-dom";

export default function Register() {
  const location = useLocation();
  const eventId = location.state?.eventId || "";

  const [form, setForm] = useState({
    name: "",
    email: "",
    eventId: eventId,
  });

  const [nameError, setNameError] = useState(false);
  const [emailError, setEmailError] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "name") {
      const regex = /^[a-zA-Z\s]*$/;
      if (!regex.test(value)) {
        setNameError(true);
      } else {
        setNameError(false);
      }
      setForm({ ...form, [name]: value.replace(/[^a-zA-Z\s]/g, "") });
      return;
    }

    if (name === "email") {
      const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!regex.test(value)) {
        setEmailError(true);
      } else {
        setEmailError(false);
      }
    }

    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!nameError && !emailError && form.name.trim() !== "") {
      // ✅ Show Bootstrap modal
      const modal = new window.bootstrap.Modal(
        document.getElementById("successModal")
      );
      modal.show();

      // Auto close after 3.5 seconds
      setTimeout(() => {
        modal.hide();
      }, 3000);

      // Reset form
      setForm({
        name: "",
        email: "",
        eventId: eventId,
      });
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 md:px-6 py-10">
      <h1 className="text-3xl font-bold mb-6">Register</h1>

      <form
        onSubmit={handleSubmit}
        className="dark:bg-gray-800 p-6 rounded-lg shadow-sm"
      >
        {/* Name Input */}
        <div className="mb-4">
          <label className="block mb-1 text-sm font-medium">Name</label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            placeholder="Enter your full name"
            className={`w-full p-2 border rounded-md dark:bg-gray-700 ${
              nameError ? "border-red-500 focus:ring-red-500" : "border-gray-300"
            }`}
          />
          {nameError && (
            <p className="text-red-500 text-sm mt-1">
              ❌ Only letters and spaces are allowed.
            </p>
          )}
        </div>

        {/* Email Input */}
        <div className="mb-4">
          <label className="block mb-1 text-sm font-medium">Email</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
            placeholder="Enter your email address"
            className={`w-full p-2 border rounded-md dark:bg-gray-700 ${
              emailError ? "border-red-500 focus:ring-red-500" : "border-gray-300"
            }`}
          />
          {emailError && (
            <p className="text-red-500 text-sm mt-1">
              ❌ Please enter a valid email address.
            </p>
          )}
        </div>

        {/* Event ID Input */}
        <div className="mb-4">
          <label className="block mb-1 text-sm font-medium">Event ID</label>
          <input
            type="text"
            name="eventId"
            value={form.eventId}
            onChange={handleChange}
            required
            placeholder="Enter the event ID"
            className="w-full p-2 border rounded-md dark:bg-gray-700"
          />
        </div>

        <button
          type="submit"
          disabled={nameError || emailError || form.name.trim() === ""}
          className={`w-full py-2 px-4 rounded-md ${
            nameError || emailError || form.name.trim() === ""
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-indigo-600 text-white"
          }`}
        >
          Submit
        </button>
      </form>

      {/* ✅ Bootstrap Success Modal */}
      <div
        className="modal fade"
        id="successModal"
        tabIndex="-1"
        aria-labelledby="successModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header bg-success text-white">
              <h5 className="modal-title text-center" id="successModalLabel">
                🎉 Registration Successful
              </h5>
            </div>
            <div className="modal-body text-dark">
              Your registration has been completed successfully.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
