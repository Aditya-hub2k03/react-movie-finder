import React, { useEffect, useRef, useState } from "react";
import useDebounce from "../hooks/useDebounce";

export default function SearchBar({ onSearch, apiKey }) {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [open, setOpen] = useState(false);
  const debounced = useDebounce(query, 350);
  const boxRef = useRef(null);

  useEffect(() => {
    const handler = (e) => { if (boxRef.current && !boxRef.current.contains(e.target)) setOpen(false); };
    document.addEventListener("click", handler);
    return () => document.removeEventListener("click", handler);
  }, []);

  useEffect(() => {
    async function fetchSuggestions() {
      if (!debounced) { setSuggestions([]); return; }
      try {
        const res = await fetch(`https://api.themoviedb.org/3/search/movie?api_key=${apiKey}&query=${encodeURIComponent(debounced)}&page=1&include_adult=false`);
        const data = await res.json();
        const unique = [];
        const seen = new Set();
        (data.results || []).slice(0, 8).forEach(m => {
          const title = m.title || m.original_title;
          if (title && !seen.has(title)) { seen.add(title); unique.push({ id: m.id, title }); }
        });
        setSuggestions(unique);
        setOpen(true);
      } catch (e) {
        setSuggestions([]);
      }
    }
    fetchSuggestions();
  }, [debounced, apiKey]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    onSearch(query.trim(), 1);
    setOpen(false);
  };

  const choose = (title) => {
    setQuery(title);
    onSearch(title, 1);
    setOpen(false);
  };

  return (
    <div className="w-full max-w-md relative" ref={boxRef}>
      <form onSubmit={handleSubmit} className="flex gap-2 mb-2 w-full">
        <input
          type="text"
          placeholder="Search movies..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => suggestions.length && setOpen(true)}
          className="flex-grow px-4 py-2 rounded-md text-black"
        />
        <button
          type="submit"
          className="px-4 py-2 bg-yellow-400 text-black font-semibold rounded-md hover:bg-yellow-300 transition"
        >
          Search
        </button>
      </form>

      {open && suggestions.length > 0 && (
        <ul className="absolute z-20 w-full bg-white text-gray-900 rounded-md shadow-lg max-h-64 overflow-auto">
          {suggestions.map(s => (
            <li
              key={s.id}
              className="px-3 py-2 hover:bg-gray-100 cursor-pointer truncate"
              onClick={() => choose(s.title)}
              title={s.title}
            >
              {s.title}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
