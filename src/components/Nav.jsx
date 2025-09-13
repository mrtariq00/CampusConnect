import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

function NavLink({ to, children }) {
  return (
    <Link
      to={to}
      className="text-sm font-medium text-gray-700 dark:text-gray-200 hover:underline"
    >
      {children}
    </Link>
  );
}

function MobileLink({ to, children, onClick }) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className="py-2 px-3 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700"
    >
      {children}
    </Link>
  );
}

export default function Nav({ dark, setDark }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-white/60 dark:bg-gray-800/60 backdrop-blur sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-4 flex items-center justify-between">

        <Link to="/" className="flex items-center gap-3">
          <div className="ms-4 w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold">
              CampusConnect
          </div>
          {/* <div className="hidden sm:block">
            <div className="text-lg font-semibold">College Events</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">
              Information & Registration
            </div>
          </div> */}
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/events">Events</NavLink>
          <NavLink to="/gallery">Gallery</NavLink>
          <NavLink to="/register">Registration</NavLink>
          <NavLink to="/contact">Contact</NavLink>
          <NavLink to="/calendar">Calendar</NavLink>
          {/* <NavLink to="/bookmark">Bookmarks</NavLink> */}
          <NavLink to="/feedback">Feedback</NavLink>
        </nav>

       
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden px-4 pb-4"
          >
            <nav className="flex flex-col gap-2">
              <MobileLink to="/" onClick={() => setOpen(false)}>
                Home
              </MobileLink>
              <MobileLink to="/about" onClick={() => setOpen(false)}>
                About
              </MobileLink>
              <MobileLink to="/events" onClick={() => setOpen(false)}>
                Events
              </MobileLink>
              <MobileLink to="/gallery" onClick={() => setOpen(false)}>
                Gallery
              </MobileLink>
              <MobileLink to="/register" onClick={() => setOpen(false)}>
                Registration
              </MobileLink>
              <MobileLink to="/contact" onClick={() => setOpen(false)}>
                Contact
              </MobileLink>
              <MobileLink to="/feedback" onClick={() => setOpen(false)}>
                Feedback
              </MobileLink>
              <MobileLink  to="/calendar" onClick={() => setOpen(false)}>
               Calendar
              </MobileLink>
            </nav>
          </motion.div>   
        )}
      </AnimatePresence>
    </header>
  );
}
