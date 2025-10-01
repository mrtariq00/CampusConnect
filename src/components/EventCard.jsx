import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaBookmark,
  FaRegBookmark,
} from "react-icons/fa";
import "../css/CardEvents.css";

const formatDateTime = (date, time) => {
  const d = new Date(date + " " + time);
  return d.toLocaleString("en-US", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
};

export default function EventCard({ event }) {
  const [bookmarked, setBookmarked] = useState(false);
  const [isPast, setIsPast] = useState(false);

  // ✅ Load bookmark state
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("bookmarks")) || [];
    setBookmarked(saved.includes(event.id));
  }, [event.id]);

  // ✅ Check if event is outdated
  useEffect(() => {
    const eventDateTime = new Date(event.date + " " + event.time);
    setIsPast(eventDateTime < new Date());
  }, [event.date, event.time]);

  const handleBookmark = () => {
    const saved = JSON.parse(localStorage.getItem("bookmarks")) || [];
    let updated;

    if (saved.includes(event.id)) {
      updated = saved.filter((id) => id !== event.id);
    } else {
      updated = [...saved, event.id];
    }

    localStorage.setItem("bookmarks", JSON.stringify(updated));
    setBookmarked(!bookmarked);
  };

  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ duration: 0.2 }}
      className="card event-card shadow-sm border-0"
    >
      <div className="position-relative">
        <img
          src={event.image}
          alt={event.title}
          className="card-img-top event-img"
        />
        {/* ✅ Bookmark Icon */}
        <div
          onClick={handleBookmark}
          className="position-absolute top-0 end-0 m-2 p-2 bg-light rounded-circle shadow-sm"
          style={{ cursor: "pointer" }}
        >
          {bookmarked ? (
            <FaBookmark className="text-primary fs-5" />
          ) : (
            <FaRegBookmark className="text-secondary fs-5" />
          )}
        </div>
      </div>

      <div className="card-body">
        <h5 className="card-title fw-bold">{event.title}</h5>

        <div className="text-muted small mb-1 d-flex align-items-center gap-2">
          <FaCalendarAlt className="text-primary" />
          {formatDateTime(event.date, event.time)}
        </div>

        <div className="text-secondary small mb-2 d-flex align-items-center gap-2">
          <FaMapMarkerAlt className="text-danger" />
          {event.location}
        </div>

        <p className="card-text text-muted small mb-3">
          {event.short.length > 100
            ? event.short.slice(0, 100) + "..."
            : event.short}
        </p>

        <div className="d-flex justify-content-between align-items-center">
          <Link
            to={`/events/${event.id}`}
            className="btn btn-outline-primary btn-sm"
          >
            View Details
          </Link>

          {isPast ? (
            <button className="btn btn-secondary btn-sm" disabled>
              Expired
            </button>
          ) : (
            <Link
              to="/register"
              state={{ eventId: event.id }}
              className="btn btn-primary btn-sm"
            >
              Register
            </Link>
          )}
        </div>
      </div>
    </motion.div>
  );
}
