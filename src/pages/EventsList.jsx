import React, { useState } from "react";
import EventsData from "../data/EventsData.json";
import EventCard from "../components/EventCard";

export default function EventsList() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [year, setYear] = useState("All"); // new year filter

  // Categories for filtering
  let categories = [...new Set(EventsData.map((event) => event.category))];
  categories.unshift("All");

  // Years for filtering
  let years = [...new Set(EventsData.map((event) => event.year))];
  years.unshift("All");

  // Filter events by category
  let filteredEvents =
    category === "All"
      ? EventsData
      : EventsData.filter((e) => e.category === category);

  // Search filter (by event name)
  if (search.trim() !== "") {
    filteredEvents = filteredEvents.filter((e) =>
      e.title.toLowerCase().includes(search.toLowerCase())
    );
  }

  // Year filter
  if (year !== "All") {
    filteredEvents = filteredEvents.filter((e) => e.year === year);
  }

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 py-10">
      <h1 className="text-3xl font-bold mb-6">All Events</h1>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        {/* Filter by Category */}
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

        {/* Search bar */}
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="🔍 Search events..."
          className="flex-1 p-2 border rounded-md dark:bg-gray-700"
        />

        {/* Year filter */}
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

      {/* Event Cards */}
      {filteredEvents.length > 0 ? (
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {filteredEvents.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      ) : (
        <p className="text-gray-600 dark:text-gray-400">
          No events found matching your filters.
        </p>
      )}
    </div>
  );
}