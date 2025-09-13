import React, { useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import EventsData from "../data/EventsData.json";
import "../css/Gallery.css";

export default function Gallery() {
  const [index, setIndex] = useState(-1); // -1 means closed
  const [category, setCategory] = useState("All");
  const [year, setYear] = useState("All");

  // Categories (departments) from events
  let categories = [...new Set(EventsData.map((event) => event.category))];
  categories.unshift("All");

  // Years from events
  let years = [...new Set(EventsData.map((event) => event.year))];
  years.unshift("All");

  // Filter events based on selected category and year
  let filteredEvents = EventsData;
  if (category !== "All") {
    filteredEvents = filteredEvents.filter((e) => e.category === category);
  }
  if (year !== "All") {
    filteredEvents = filteredEvents.filter((e) => e.year === year);
  }

  // Convert filtered events to gallery images
  const images = filteredEvents.map((event) => ({ src: event.image }));

  return (
    <div className="gallery-container">
      <h1 className="gallery-title">Campus Memories</h1>

      {/* Filter controls */}
      <div className="filters mb-6 flex flex-col sm:flex-row gap-4">
        {/* Department (Category) Filter */}
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="p-2 border rounded-md dark:bg-gray-700"
        >
          {categories.map((c, idx) => (
            <option key={idx} value={c}>
              {c} Events
            </option>
          ))}
        </select>

        {/* Year Filter */}
        <select
          value={year}
          onChange={(e) => setYear(e.target.value)}
          className="p-2 border rounded-md dark:bg-gray-700"
        >
          {years.map((y, idx) => (
            <option key={idx} value={y}>
              {y === "All" ? "All Years" : y}
            </option>
          ))}
        </select>
      </div>

      {/* Gallery Grid */}
      {/* Gallery Grid */}
      <div className="gallery-grid">
        {images.length > 0 ? (
          images.map((image, i) => (
            <div key={i} className="gallery-item" onClick={() => setIndex(i)}>
              <img
                src={image.src}
                alt={`Gallery Image ${i + 1}`}
                className="gallery-img"
              />
              <div className="gallery-overlay">
                <span>View</span>
              </div>
            </div>
          ))
        ) : (
          <p className="text-gray-600 dark:text-gray-400">
            No images found for this filter.
          </p>
        )}
      </div>

      {/* Lightbox */}
      <Lightbox
        open={index >= 0}
        index={index}
        close={() => setIndex(-1)}
        slides={images}
      />
    </div>
  );
}