import React from "react";
import { useParams, Link } from "react-router-dom";
import EventsData from "../data/EventsData.json";

const formatDate = (iso) => new Date(iso).toLocaleDateString();

export default function EventDetails() {
  const { id } = useParams();
  const event = EventsData.find((e) => e.id === id);

  if (!event) {
    return (
      <div className="max-w-4xl mx-auto px-4 md:px-6 py-10">
        <h1 className="text-2xl font-bold mb-4">Event Not Found</h1>
        <Link to="/events" className="text-indigo-600">
          ← Back to Events
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 md:px-6 py-10">
      <img
        src={event.image}
        alt={event.title}
        className="w-full h-100 object-cover rounded-lg mb-6"
      />
      <h1 className="text-3xl font-bold mb-2">{event.title}</h1>
      <div className="text-gray-500 mb-4">
        {formatDate(event.date)} • {event.time} • {event.location}
      </div>
      <p className="text-gray-600 dark:text-gray-300 mb-6">
        {event.description}
      </p>
      <Link
        to="/register"
        state={{ eventId: event.id }}
        className="inline-block py-2 px-4 rounded-md bg-indigo-600 text-white"
      >
        Register Now
      </Link>
    </div>
  );
}