import React, { useState } from "react";
import EventsData from "../data/EventsData.json";

export default function Feedback() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    userType: "Student",
    event: "",
    rating: "5",
    comments: "",
  });

  const [nameError, setNameError] = useState(false);
  const [emailError, setEmailError] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "name") {
      const regex = /^[a-zA-Z\s]*$/;
      setNameError(!regex.test(value));
      setForm({ ...form, [name]: value.replace(/[^a-zA-Z\s]/g, "") });
      return;
    }

    if (name === "email") {
      const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      setEmailError(!regex.test(value));
    }

    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!nameError && !emailError && form.name.trim() !== "") {
      // ✅ Show modal instead of alert
      const modal = new window.bootstrap.Modal(
        document.getElementById("feedbackModal")
      );
      modal.show();

      setTimeout(() => {
        modal.hide();
      }, 3500);

      setForm({
        name: "",
        email: "",
        userType: "Student",
        event: "",
        rating: "5",
        comments: "",
      });
    }
  };

  const titles = EventsData.map((event) => event.title);

  return (
    <div className="max-w-lg mx-auto px-4 md:px-6 py-10">
      <h1 className="text-3xl font-bold mb-6">Event Feedback</h1>
      <form
        onSubmit={handleSubmit}
        className="dark:bg-gray-800 p-6 rounded-lg shadow-md space-y-4"
      >
        {/* Name */}
        <div>
          <label className="block text-sm font-medium mb-1">Name</label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            className={`w-full p-2 border rounded-md dark:bg-gray-700 ${
              nameError ? "border-red-500 focus:ring-red-500" : "border-gray-300"
            }`}
            placeholder="Enter your full name"
          />
          {nameError && (
            <p className="text-red-500 text-sm mt-1">
              ❌ Only letters and spaces are allowed.
            </p>
          )}
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-medium mb-1">Email</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
            className={`w-full p-2 border rounded-md dark:bg-gray-700 ${
              emailError ? "border-red-500 focus:ring-red-500" : "border-gray-300"
            }`}
            placeholder="example@college.edu"
          />
          {emailError && (
            <p className="text-red-500 text-sm mt-1">
              ❌ Please enter a valid email address.
            </p>
          )}
        </div>

        {/* User Type */}
        <div>
          <label className="block text-sm font-medium mb-1">User Type</label>
          <select
            name="userType"
            value={form.userType}
            onChange={handleChange}
            className="w-full p-2 border rounded-md dark:bg-gray-700"
          >
            <option>Student</option>
            <option>Faculty</option>
            <option>Staff</option>
            <option>Guest</option>
          </select>
        </div>

        {/* Event Attended */}
        <div>
          <label className="block text-sm font-medium mb-1">
            Event Attended
          </label>
          <select
            name="event"
            value={form.event}
            onChange={handleChange}
            required
            className="w-full p-2 border rounded-md dark:bg-gray-700"
          >
            <option value="">Select an event</option>
            {titles.map((ev, idx) => (
              <option key={idx} value={ev}>
                {ev}
              </option>
            ))}
          </select>
        </div>

        {/* Rating */}
        <div>
          <label className="block text-sm font-medium mb-1">Rating</label>
          <div className="flex gap-3">
            {[1, 2, 3, 4, 5].map((num) => (
              <label key={num} className="flex items-center gap-1">
                <input
                  type="radio"
                  name="rating"
                  value={num}
                  checked={form.rating === num.toString()}
                  onChange={handleChange}
                />
                {num}
              </label>
            ))}
          </div>
        </div>

        {/* Comments */}
        <div>
          <label className="block text-sm font-medium mb-1">Comments</label>
          <textarea
            name="comments"
            value={form.comments}
            onChange={handleChange}
            rows="4"
            required
            placeholder="Share your suggestions or opinions..."
            className="w-full p-2 border rounded-md dark:bg-gray-700"
          />
        </div>

        <button
          type="submit"
          disabled={nameError || emailError || form.name.trim() === ""}
          className={`w-full py-2 px-4 rounded-md font-medium ${
            nameError || emailError || form.name.trim() === ""
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-indigo-600 text-white hover:bg-indigo-700"
          }`}
        >
          Submit Feedback
        </button>
      </form>

      {/* ✅ Feedback Success Modal */}
      <div
        className="modal fade"
        id="feedbackModal"
        tabIndex="-1"
        aria-labelledby="feedbackModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div
            className="modal-content text-center text-white shadow-lg border-0"
            style={{
              background: "linear-gradient(135deg, #2196f3, #0d47a1)",
              borderRadius: "15px",
            }}
          >
            <div className="modal-header border-0 justify-content-center">
              <h5
                className="modal-title fw-bold"
                id="feedbackModalLabel"
              >
                ✅ Feedback Submitted
              </h5>
            </div>
            <div className="modal-body fs-5">
              🎉 Thank you for your feedback! Your response has been recorded.
            </div>
            <div className="modal-footer border-0 justify-content-center">
              <button
                type="button"
                className="btn btn-light fw-bold px-4 rounded-pill shadow-sm"
                data-bs-dismiss="modal"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
