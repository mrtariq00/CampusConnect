
import React from "react";

export default function Footer() {
  return (
    <footer className="mt-10 border-t border-gray-200 dark:border-gray-700 bg-white/30 dark:bg-transparent">
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-sm">© {new Date().getFullYear()} College Events • student.salmanb799gamil.com</div>
        <div className="flex gap-3">
          <a className="text-sm hover:underline" href="#">Twitter</a>
          <a className="text-sm hover:underline" href="#">Facebook</a>
          <a className="text-sm hover:underline" href="#">Instagram</a>
        </div>
      </div>
    </footer>
  );
}
