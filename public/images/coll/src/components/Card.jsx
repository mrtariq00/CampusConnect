import React, { useState } from "react";

export default function Card({ idx, image, title, description }) {
  const [hover, setHover] = useState(false);

  return (
    <div
      key={idx}
      style={{
        backgroundColor: "#1e293b", // same as dark:bg-gray-800
        borderRadius: "12px",
        overflow: "hidden",
        boxShadow: hover
          ? "0 12px 24px rgba(0,0,0,0.2)"
          : "0 4px 6px rgba(0,0,0,0.1)",
        transform: hover ? "translateY(-8px)" : "translateY(0)",
        transition: "all 0.3s ease-in-out",
        cursor: "pointer",
      }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <img
        src={image}
        alt={title}
        style={{
          width: "100%",
          height: "240px",
          objectFit: "cover",
        }}
      />
      <div style={{ padding: "16px" }}>
        <h4 style={{ fontWeight: 600, fontSize: "18px", marginBottom: "8px" }}>
          {title}
        </h4>
        <p style={{ fontSize: "14px" }}>{description}</p>
      </div>
    </div>
  );
}