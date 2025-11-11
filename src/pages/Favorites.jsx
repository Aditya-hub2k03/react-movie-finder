import React from "react";
import { useFavorites } from "../context/FavoritesContext";
import MovieCard from "../components/MovieCard";

export default function FavoritesPage() {
  const { favorites } = useFavorites();

  if (!favorites.length)
    return <p className="text-gray-400 mt-6">No favorites yet ❤️</p>;

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-6 mt-4">
      {favorites.map((movie) => (
        <MovieCard key={movie.id} movie={movie} onOpen={() => {}} />
      ))}
    </div>
  );
}
