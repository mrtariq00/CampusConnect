import React, { useState } from "react";
import contacts from "../data/contacts.json";
import "../css/Contact.css";

export default function Contact() {
  const [view, setView] = useState("faculty");

  // ✅ Form state
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [nameError, setNameError] = useState(false);
  const [emailError, setEmailError] = useState(false);

  const faculty = contacts.filter((c) => c.type === "faculty");
  const students = contacts.filter((c) => c.type === "student");

  const displayed = view === "faculty" ? faculty : students;

  // ✅ Validation + state update
  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "name") {
      const regex = /^[A-Za-z\s]*$/;
      if (!regex.test(value)) {
        setNameError(true);
      } else {
        setNameError(false);
      }
      setForm({ ...form, [name]: value.replace(/[^A-Za-z\s]/g, "") });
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
      // ✅ Show modal instead of alert
      const modal = new window.bootstrap.Modal(
        document.getElementById("successModal")
      );
      modal.show();

      setTimeout(() => {
        modal.hide();
      }, 3500);

      setForm({
        name: "",
        email: "",
        message: "",
      });
    }
  };

  return (
    <div className="container py-5">
      <h1 className="mb-4 fw-bold text-center">Contact Us</h1>
      <p className="text-muted text-center mb-4">
        For any queries regarding events or registration, please reach out to
        our coordinators.
      </p>

      {/* Toggle Button */}
      <div className="text-center mb-5 btn-toggle-group">
        <button
          className="btn btn-outline-primary"
          onClick={() => setView("faculty")}
          disabled={view === "faculty"}
        >
          Faculty Coordinators
        </button>
        <button
          className="btn btn-outline-success"
          onClick={() => setView("student")}
          disabled={view === "student"}
        >
          Student Coordinators
        </button>
      </div>

      {/* Coordinator Cards */}
      <div className="row g-4">
        {displayed.map((c) => (
          <div className="col-12 col-md-3" key={c.id}>
            <div className="card shadow-sm h-100 text-white contact-card">
              <img
                src={c.image}
                className="card-img-top rounded-top img-our"
                alt={c.name}
              />
              <div className="card-body">
                <h5 className="card-title">{c.name}</h5>
                <h6
                  className={`card-subtitle mb-2 ${
                    view === "faculty" ? "text-info" : "text-warning"
                  }`}
                >
                  {c.designation}
                </h6>
                <p className="card-text small">
                  <strong>Dept:</strong> {c.department}
                  <br />
                  <strong>Email:</strong>{" "}
                  <a
                    href={`mailto:${c.email}`}
                    className="text-decoration-none text-light"
                  >
                    {c.email}
                  </a>
                  <br />
                  <strong>Phone:</strong>{" "}
                  <a
                    href={`tel:${c.phone}`}
                    className="text-decoration-none text-light"
                  >
                    {c.phone}
                  </a>
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Google Map + Contact Form */}
      <h2 className="h5 fw-bold mt-5 mb-3">Our Location & Contact</h2>
      <div className="row g-4">
        {/* Contact Form */}
        <div className="col-12 col-lg-6">
          <div className="card shadow-sm p-4 h-100 ourbg">
            <h3 className="h5 fw-bold mb-3">Send us a Message</h3>
            <form onSubmit={handleSubmit}>
              {/* Name */}
              <div className="mb-3">
                <label className="form-label">Name</label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  className={`form-control ourbg3 ${
                    nameError ? "is-invalid" : ""
                  }`}
                  placeholder="Your name"
                  required
                />
                {nameError && (
                  <div className="invalid-feedback">
                    ❌ Only alphabets and spaces are allowed.
                  </div>
                )}
              </div>

              {/* Email */}
              <div className="mb-3">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  className={`form-control ourbg3 ${
                    emailError ? "is-invalid" : ""
                  }`}
                  placeholder="Your email"
                  required
                />
                {emailError && (
                  <div className="invalid-feedback">
                    ❌ Please enter a valid email address.
                  </div>
                )}
              </div>

              {/* Message */}
              <div className="mb-3">
                <label className="form-label">Message</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  className="form-control ourbg3"
                  rows="4"
                  placeholder="Write your message..."
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={
                  nameError || emailError || form.name.trim() === ""
                }
                className={`btn w-100 ${
                  nameError || emailError || form.name.trim() === ""
                    ? "btn-secondary disabled"
                    : "btn-primary"
                }`}
              >
                Send Message
              </button>
            </form>
          </div>
        </div>

        {/* Map */}
        <div className="col-12 col-lg-6">
          <div className="ratio ratio-16x9 rounded shadow">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3619.3030981450906!2d67.1520719!3d24.887640899999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33999ec8ecc87%3A0xda9cc5004c86e53f!2sMETRO%20Stargate%20Store%2C%20Karachi!5e0!3m2!1sen!2s!4v1757575468136!5m2!1sen!2s"
              width="600"
              height="450"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              title="Campus Location"
            ></iframe>
          </div>
        </div>
      </div>

      {/* ✅ Success Modal */}
      <div
        className="modal fade"
        id="successModal"
        tabIndex="-1"
        aria-labelledby="successModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div
            className="modal-content text-center text-white shadow-lg border-0"
            style={{
              background: "linear-gradient(135deg, #4caf50, #2e7d32)",
              borderRadius: "15px",
            }}
          >
            <div className="modal-header border-0 justify-content-center">
              <h5
                className="modal-title fw-bold"
                id="successModalLabel"
              >
                ✅ Message Sent!
              </h5>
            </div>
            <div className="modal-body fs-5">
              🎉 Thank you for reaching out. We’ll get back to you soon.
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
