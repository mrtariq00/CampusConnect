import React, { useState } from "react";
import events from "../data/EventsData.json";
import styles from "../css/EventCalendar.module.css";

const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export default function Calendar() {
  const currentYear = new Date().getFullYear().toString();
  const [selectedYear, setSelectedYear] = useState(currentYear);
  const [selectedEvents, setSelectedEvents] = useState([]);
  const [showPopup, setShowPopup] = useState(false);

  // Group events by date for selected year
  const eventsByDate = events.reduce((acc, event) => {
    const date = new Date(event.date);
    if (date.getFullYear().toString() === selectedYear) {
      const key = date.toDateString();
      if (!acc[key]) acc[key] = [];
      acc[key].push(event);
    }
    return acc;
  }, {});

  const handleDateClick = (dateKey) => {
    if (eventsByDate[dateKey]) {
      setSelectedEvents(eventsByDate[dateKey]);
      setShowPopup(true);
    }
  };

  const renderCalendar = (monthIndex) => {
    const firstDay = new Date(selectedYear, monthIndex, 1).getDay();
    const daysInMonth = new Date(selectedYear, monthIndex + 1, 0).getDate();
    const weeks = [];
    let day = 1;

    for (let i = 0; i < 6; i++) {
      const week = [];
      for (let j = 0; j < 7; j++) {
        if ((i === 0 && j < firstDay) || day > daysInMonth) {
          week.push(<td key={j}></td>);
        } else {
          const dateObj = new Date(selectedYear, monthIndex, day);
          const dateKey = dateObj.toDateString();
          const hasEvent = eventsByDate[dateKey];

          week.push(
            <td
              key={j}
              className={hasEvent ? styles.eventDay : ""}
              title={hasEvent ? hasEvent.map((e) => e.title).join(", ") : ""}
              onClick={() => handleDateClick(dateKey)}
              style={{ cursor: hasEvent ? "pointer" : "default" }}
            >
              {day}
            </td>
          );
          day++;
        }
      }
      weeks.push(<tr key={i}>{week}</tr>);
    }
    return weeks;
  };

  const uniqueYears = [
    ...new Set(events.map((e) => new Date(e.date).getFullYear())),
  ];

  return (
    <div className={styles.calendarContainer}>
      {/* Year Selector */}
      <div className={styles.yearSelector}>
        <label>Select Year: </label>
        <select
          value={selectedYear}
          onChange={(e) => setSelectedYear(e.target.value)}
        >
          {uniqueYears.map((yr) => (
            <option key={yr} value={yr}>
              {yr}
            </option>
          ))}
        </select>
      </div>

      {/* Calendar Grid */}
      <div className={styles.calendarGrid}>
        {months.map((month, index) => (
          <div key={month} className={styles.calendarMonth}>
            <h3>
              {month} {selectedYear}
            </h3>
            <table>
              <thead>
                <tr>
                  <th>Su</th>
                  <th>Mo</th>
                  <th>Tu</th>
                  <th>We</th>
                  <th>Th</th>
                  <th>Fr</th>
                  <th>Sa</th>
                </tr>
              </thead>
              <tbody>{renderCalendar(index)}</tbody>
            </table>
          </div>
        ))}
      </div>

      {/* Popup Modal */}
      {showPopup && (
        <div
          className={styles.popupOverlay}
          onClick={() => setShowPopup(false)}
        >
          <div
            className={styles.popupContent}
            onClick={(e) => e.stopPropagation()}
          >
            <h2>Events</h2>
            {selectedEvents.map((event) => (
              <div key={event.id} className={styles.eventPopupCard}>
                <h3>{event.title}</h3>
                <p>
                  <strong>Date:</strong> {event.date}
                </p>
                <p>
                  <strong>Time:</strong> {event.time}
                </p>
                <p>
                  <strong>Location:</strong> {event.location}
                </p>
                <p>{event.description}</p>
              </div>
            ))}
            <button
              className={styles.closeButton}
              onClick={() => setShowPopup(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
