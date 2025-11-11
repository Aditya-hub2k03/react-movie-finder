import React, { useEffect, useState } from "react";

export default function Header({ currentPage, setCurrentPage }) {
  const [dark, setDark] = useState(() => {
    return localStorage.getItem("theme") !== "light";
  });

  useEffect(() => {
    document.body.classList.toggle("bg-gray-900", dark);
    document.body.classList.toggle("bg-white", !dark);
    document.body.classList.toggle("text-white", dark);
    document.body.classList.toggle("text-gray-900", !dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  return (
    <header className="flex items-center justify-between w-full max-w-4xl mb-6">
      <h1 className="text-2xl sm:text-3xl font-bold text-yellow-400">🎬 Movie Finder</h1>
      <div className="flex gap-3 items-center">
        <button
          onClick={() => setCurrentPage("home")}
          className={`px-3 py-1 rounded-md ${currentPage === "home" ? "bg-yellow-400 text-black" : "bg-gray-800 hover:bg-gray-700"} transition`}
        >
          Home
        </button>
        <button
          onClick={() => setCurrentPage("favorites")}
          className={`px-3 py-1 rounded-md ${currentPage === "favorites" ? "bg-yellow-400 text-black" : "bg-gray-800 hover:bg-gray-700"} transition`}
        >
          Favorites ❤️
        </button>
        <button
          onClick={() => setDark((prev) => !prev)}
          className="px-2 py-1 rounded-md bg-gray-800 hover:bg-gray-700 transition"
          title="Toggle Theme"
        >
          {dark ? "🌙" : "☀️"}
        </button>
      </div>
    </header>
  );
}
