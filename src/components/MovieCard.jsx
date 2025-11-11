import React from "react";
import { useFavorites } from "../context/FavoritesContext";

export default function MovieCard({ movie, onOpen }) {
  const { favorites, addToFavorites, removeFromFavorites } = useFavorites();
  const imgBase = "https://image.tmdb.org/t/p/w500";
  const isFavorite = favorites.some((f) => f.id === movie.id);

  const toggleFav = (e) => {
    e.stopPropagation();
    if (isFavorite) removeFromFavorites(movie.id);
    else addToFavorites(movie);
  };

  return (
    <div
      className="bg-gray-800 rounded-lg shadow-lg overflow-hidden transform hover:scale-105 hover:shadow-xl hover:shadow-yellow-400/20 transition duration-300 cursor-pointer"
      onClick={() => onOpen(movie)}
      title={movie.title}
    >
      {movie.poster_path ? (
        <img src={`${imgBase}${movie.poster_path}`} alt={movie.title} className="w-full h-80 object-cover" />
      ) : (
        <div className="h-80 flex items-center justify-center text-gray-500">No Image</div>
      )}
      <div className="p-4">
        <h3 className="font-semibold text-lg truncate">{movie.title}</h3>
        <p className="text-gray-400 text-sm">⭐ {movie.vote_average ? movie.vote_average.toFixed(1) : "N/A"}</p>
        <p className="text-gray-400 text-sm mb-2">📅 {movie.release_date || "Unknown"}</p>

        <button
          onClick={toggleFav}
          className={`w-full py-2 rounded-md mt-2 font-semibold transition ${isFavorite ? "bg-red-500 hover:bg-red-600" : "bg-yellow-400 text-black hover:bg-yellow-300"}`}
        >
          {isFavorite ? "Remove from ❤️" : "Add to ❤️"}
        </button>
      </div>
    </div>
  );
}
