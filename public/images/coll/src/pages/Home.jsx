import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Card from "../components/Card";
import EventsData from "../data/EventsData.json";
import "../css/Home.css"

export default function Home() {
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowIntro(false), 2500); // intro lasts 2.5s
    return () => clearTimeout(timer);
  }, []);

  const featured = EventsData.filter((p) => p.feature);
  const upcoming = EventsData.filter((p) => p.upcoming);
  const slides = EventsData.slice(0, 4);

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

      {/* ================= Main Content ================= */}
      {!showIntro && (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          {/* Welcome Header */}
          <div className="text-center mb-5">
            <h1 className="fw-bold mb-3">Welcome to College Events</h1>
            <p className="text-muted">
              Stay updated with campus events, competitions, and cultural
              programs. Register online to join the action — from fests and
              seminars to sports and workshops. Discover, connect, and grow.
            </p>
          </div>

          {/* Bootstrap Carousel */}
          <div
            id="carouselExampleDark"
            className="carousel carousel-dark slide mb-5"
            data-bs-ride="carousel"
          >
            <div className="carousel-indicators">
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  data-bs-target="#carouselExampleDark"
                  data-bs-slide-to={idx}
                  className={idx === 0 ? "active" : ""}
                  aria-current={idx === 0 ? "true" : undefined}
                  aria-label={`Slide ${idx + 1}`}
                />
              ))}
            </div>

            <div className="carousel-inner rounded shadow">
              {slides.map((slide, idx) => (
                <div
                  key={idx}
                  className={`carousel-item ${idx === 0 ? "active" : ""}`}
                  data-bs-interval={slide.interval || 5000}
                >
                  <img
                    src={slide.image}
                    className="d-block w-100"
                    alt={slide.title}
                    style={{ height: "450px", objectFit: "cover" }}
                  />
                  <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-50 p-3 rounded">
                    <h5 className="text-white">{slide.title}</h5>
                    <p className="text-light">{slide.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <button
              className="carousel-control-prev"
              type="button"
              data-bs-target="#carouselExampleDark"
              data-bs-slide="prev"
            >
              <span className="carousel-control-prev-icon" aria-hidden="true"></span>
              <span className="visually-hidden">Previous</span>
            </button>
            <button
              className="carousel-control-next"
              type="button"
              data-bs-target="#carouselExampleDark"
              data-bs-slide="next"
            >
              <span className="carousel-control-next-icon" aria-hidden="true"></span>
              <span className="visually-hidden">Next</span>
            </button>
          </div>

          {/* Featured Events */}
          {/* <h2 className="h4 fw-semibold mb-3">Featured Events</h2>
          <div className="row g-4 mb-5">
            {featured.map((item, idx) => (
              <div className="col-sm-6 col-md-4" key={idx}>
                <Card {...item} idx={idx} />
              </div>
            ))}
          </div> */}

          {/* Upcoming Events */}
          <h2 className="h4 fw-semibold mb-3">Upcoming Events</h2>
          <div className="row g-4">
            {upcoming.map((item, idx) => (
              <div className="col-sm-6 col-md-4" key={idx}>
                <Card {...item} idx={idx} />
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}
