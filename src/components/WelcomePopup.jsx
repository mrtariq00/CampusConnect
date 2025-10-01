import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CgProfile } from "react-icons/cg";

const backdropVariants = {
  visible: { opacity: 1 },
  hidden: { opacity: 0 },
};

const modalVariants = {
  hidden: { scale: 0.7, opacity: 0, y: -100 },
  visible: {
    scale: 1,
    y: 0,
    opacity: 1,
    transition: { type: "spring", stiffness: 120, damping: 15 },
  },
  exit: { scale: 0.7, opacity: 0, y: 50 },
};

const WelcomePopup = ({ isOpen, onClose, onLogout }) => {
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [loggedInUser, setLoggedInUser] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem("campusUser");
    if (savedUser) {
      setLoggedInUser(JSON.parse(savedUser));
      onClose(); // close popup if user already logged in
    }
  }, [onClose]);

  const handleNameChange = (e) => {
    const value = e.target.value;
    if (/^[A-Za-z\s]*$/.test(value)) {
      setName(value);
      setError("");
    } else {
      setError("Numbers are not allowed in the name.");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanedName = name.trim().replace(/\s+/g, " ");
    if (!/^[A-Za-z\s]+$/.test(cleanedName) || !role) {
      setError("Please enter a valid name (letters only) and select a role.");
      return;
    }
    setName(cleanedName);
    setError("");
    setSubmitted(true);

    const userData = { name: cleanedName, role };
    localStorage.setItem("campusUser", JSON.stringify(userData));
    setLoggedInUser(userData);

    setTimeout(() => {
      onClose();
    }, 3500);
  };

  const handleLogout = () => {
    localStorage.removeItem("campusUser");
    setLoggedInUser(null);
    setName("");
    setRole("");
    setSubmitted(false);

    // 👉 Tell parent to reopen popup
    if (onLogout) {
      onLogout();
    }
  };

  return (
    <>
      {loggedInUser && (
        <div className="absolute top-25 right-4 ourbg-muted text-white px-4 py-2 rounded-full shadow-lg flex items-center gap-3 z-50">
          <span>
            <CgProfile className="inline" /> Hello,{" "}
            <strong>{loggedInUser.name}</strong> ({loggedInUser.role})
          </span>
          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded text-sm font-semibold"
          >
            Logout
          </button>
        </div>
      )}

      <AnimatePresence>
        {isOpen && !loggedInUser && (
          <motion.div
            className="fixed inset-0 backdrop-blur-md flex justify-center items-center z-50 p-4"
            variants={backdropVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
          >
            <motion.div
              className="relative rounded-2xl shadow-2xl p-8 max-w-md w-full text-center bg-gradient-to-br from-white via-blue-50 to-blue-100"
              variants={modalVariants}
            >
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-16 h-16 bg-blue-500/20 blur-2xl rounded-full" />

              {!submitted ? (
                <>
                  <h2 className="text-3xl font-extrabold text-gray-800 mb-3 drop-shadow">
                    ✨ Welcome to{" "}
                    <span className="text-blue-600">Campus Connect</span>!
                  </h2>
                  <p className="text-gray-600 mb-6 text-sm">
                    Let’s get you started. Please tell us a little about
                    yourself.
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <input
                        type="text"
                        value={name}
                        onChange={handleNameChange}
                        placeholder="Enter your name"
                        className="text-black w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white/70 shadow-sm"
                      />
                    </div>

                    {/* Dropdown for role selection */}
                    <div className="mb-4">
                      <select
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        className="w-full text-black px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white/70 shadow-sm"
                      >
                        <option value="">Select your role</option>
                        <option value="Student">🎓 Student</option>
                        <option value="Guest">👤 Guest</option>
                        <option value="Staff">👩‍💼 Staff</option>
                      </select>
                    </div>

                    {error && <p className="text-red-500 text-sm">{error}</p>}

                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-full bg-blue-600 text-white font-bold py-3 px-6 rounded-full shadow-md hover:bg-blue-700 transition"
                    >
                      Continue →
                    </motion.button>
                  </form>
                </>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                >
                  <h2 className="text-3xl font-bold text-gray-800 mb-4">
                    🎉 Welcome, <span className="text-blue-600">{name}!</span>
                  </h2>
                  <p className="text-lg text-gray-600 mb-8">
                    We’re excited to have you here as a{" "}
                    <span className="font-semibold">{role}</span>. Enjoy
                    exploring Campus Connect!
                  </p>
                  <p className="text-sm text-gray-400 animate-pulse">
                    Closing in 3.5 seconds...
                  </p>
                </motion.div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default WelcomePopup;