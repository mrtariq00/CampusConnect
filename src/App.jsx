import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Components
import Nav from "./components/Nav";
import Footer from "./components/Footer";

// Pages
import Home from "./pages/Home";
import About from "./pages/About";
import EventsList from "./pages/EventsList";
import EventDetails from "./pages/EventDetails";
import Gallery from "./pages/Gallery";
import Register from "./pages/Register";
import Contact from "./pages/Contact";
import Feedback from "./pages/Feedback";
import NotFound from "./pages/NotFound";
import Calendar from "./pages/Calender";
// import Bookmark from "./pages/Bookmark";

export default function App() {
  const [dark, setDark] = useState(false);

  return (
    <Router>
      <div className={dark ? "dark" : ""}>
        <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300">
          {/* Navbar */}
          <Nav dark={dark} setDark={setDark} />

          {/* Page Content */}
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/events" element={<EventsList />} />
              <Route path="/events/:id" element={<EventDetails />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/register" element={<Register />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/feedback" element={<Feedback />} />
              <Route path="/calendar" element={<Calendar />} />
              {/* <Route path="/bookmark" element={<Bookmark />} /> */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>

          <Footer />
        </div>
      </div>
    </Router>
  );
}