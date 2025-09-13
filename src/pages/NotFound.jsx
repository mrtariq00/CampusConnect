import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="max-w-4xl mx-auto px-4 md:px-6 py-20 text-center">
      <h1 className="text-5xl font-bold mb-4">404</h1>
      <p className="mb-6">Page not found.</p>
      <Link to="/" className="text-indigo-600">
        Go Home
      </Link>
    </div>
  );
}