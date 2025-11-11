import React from "react";
import MovieCard from "./MovieCard";

export default function MovieGrid({ movies, onOpen }) {
  // 🧹 Remove duplicates by movie.id (in case same movie appears twice)
  const uniqueMovies = Array.from(
    new Map(movies.map((m) => [m.id, m])).values()
  );

  if (!uniqueMovies.length)
    return (
      <p className="text-gray-400 mt-8 text-center">
        Search for a movie to begin 🎥
      </p>
    );

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-6 mt-8">
      {uniqueMovies.map((movie, index) => (
        // ✅ Combine movie.id + index to ensure truly unique keys
        <MovieCard key={`${movie.id}-${index}`} movie={movie} onOpen={onOpen} />
      ))}
    </div>
  );
}
