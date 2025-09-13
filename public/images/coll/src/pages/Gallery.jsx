import React, { useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import EventsData from "../data/EventsData.json";
import "../css/Gallery.css";

export default function Gallery() {
  // Convert to array of objects with { src: "..." }
  const images = EventsData.map((event) => ({ src: event.image }));

  const [index, setIndex] = useState(-1); // -1 means closed

  return (
    <div className="gallery-container">
      <h1 className="gallery-title">Campus Memories</h1>

      <div className="gallery-grid">
        {images.map((image, i) => (
          <div
            key={i}
            className="gallery-item"
            onClick={() => setIndex(i)}
          >
            <img
              src={image.src}
              alt={`Gallery Image ${i + 1}`}
              className="gallery-img"
            />
            <div className="gallery-overlay">
              <span>View</span>
            </div>
          </div>
        ))}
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
