// import React, { useEffect, useState } from "react";
// import EventCard from "../components/EventCard"; // apka EventCard component
// import EventsData from "../data/EventsData.json"; // sari events ka data

// const Bookmark = () => {
//   const [bookmarkedEvents, setBookmarkedEvents] = useState([]);

//   useEffect(() => {
//     // ✅ get bookmark IDs from localStorage
//     const saved = JSON.parse(localStorage.getItem("bookmarks")) || [];

//     // ✅ filter events from JSON
//     const filtered = EventsData.filter((event) => saved.includes(event.id));
//     setBookmarkedEvents(filtered);
//   }, []);

//   return (
//     <div className="container py-4">
//       <h3 className="mb-4 fw-bold">Bookmarked Events</h3>

//       {bookmarkedEvents.length > 0 ? (
//         <div className="row g-4">
//           {bookmarkedEvents.map((event) => (
//             <div className="col-md-4" key={event.id}>
//               <EventCard event={event} />
//             </div>
//           ))}
//         </div>
//       ) : (
//         <p className="text-muted">No bookmarked events yet.</p>
//       )}
//     </div>
//   );
// };

// export default Bookmark;
