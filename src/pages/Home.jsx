import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Card from "../components/Card";
import EventsData from "../data/EventsData.json";
import "../css/Home.css";
import WelcomePopup from "../components/WelcomePopup";
import contacts from "../data/contacts.json";
import "../css/Contact.css";
import EventCard from "../components/EventCard";

export default function Home() {
  const [view, setView] = useState("faculty");
  const faculty = contacts.filter((c) => c.type === "faculty");
  const students = contacts.filter((c) => c.type === "student");
  const displayed = view === "faculty" ? faculty : students;

  const [showIntro, setShowIntro] = useState(false);
  const [isPopupOpen, setIsPopupOpen] = useState(true);

  useEffect(() => {
    const introShown = sessionStorage.getItem("introShown");

    if (!introShown) {
      setShowIntro(true);
      const timer = setTimeout(() => {
        setShowIntro(false);
        sessionStorage.setItem("introShown", "true");

        // show popup if not logged in
        if (!localStorage.getItem("campusUser")) {
          setIsPopupOpen(true);
        }
      }, 2500);

      return () => clearTimeout(timer);
    } else {
      if (!localStorage.getItem("campusUser")) {
        setIsPopupOpen(true);
      }
    }
  }, []);

  const old = EventsData.filter((p) => p.old);
  const upcoming = EventsData.filter((p) => p.upcoming);

  return (
    <div className="container py-5">
      {/* ================= Intro Animation ================= */}
      <AnimatePresence>
        {showIntro && (
          <motion.div
            className="intro-overlay"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
          >
            <motion.h1
              className="intro-text"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1 }}
            >
              Welcome to CampusConnect
            </motion.h1>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ================= Welcome Popup ================= */}
      <WelcomePopup
        isOpen={isPopupOpen}
        onClose={() => setIsPopupOpen(false)}
        onLogout={() => setIsPopupOpen(true)} // 👈 reopen popup on logout
      />

      {/* ================= Main Content ================= */}
      {!showIntro && (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <div className="text-center mb-5">
            <h1 className="fw-bold mb-3 mt-5">
              Welcome to College Events
            </h1>
            <p>
              Stay updated with campus events, competitions, and cultural
              programs. Register online to join the action — from fests and
              seminars to sports and workshops. Discover, connect, and grow.
            </p>
          </div>

          {/* Upcoming Events */}
          <h2 className="h4 fw-semibold mb-3">Upcoming Events</h2>
          <div className="row g-4">
            {upcoming.map((event, idx) => (
              <div className="col-sm-6 col-md-4" key={idx}>
                <EventCard key={event.id} event={event} />
              </div>
            ))}
          </div>

          {/* Past Events */}
          <h2 className="h4 fw-semibold mb-3">Past Events</h2>
          <div className="row g-4">
            {old.map((event, idx) => (
              <div className="col-sm-6 col-md-4" key={idx}>
                <EventCard key={event.id} event={event} />
              </div>
            ))}
          </div>

          {/* ================= Teacher Contact Section ================= */}
          <div className="text-center mb-5 btn-toggle-group mt-5">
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
        </motion.div>
      )}
    </div>
  );
}