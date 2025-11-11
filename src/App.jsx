import React, { useEffect, useState, useRef, useCallback } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import MovieGrid from "./components/MovieGrid";
import FavoritesPage from "./pages/Favorites";
import Loader from "./components/Loader";
import MovieModal from "./components/MovieModal";
import { FavoritesProvider } from "./context/FavoritesContext";
import { fetchMovies, searchMovies, fetchTrendingMovies } from "./api/tmdb";

export default function App() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [route, setRoute] = useState("home");
  const [lastQuery, setLastQuery] = useState("");
  const [modalMovie, setModalMovie] = useState(null);
  const [hasMore, setHasMore] = useState(true);

  const observerRef = useRef(null);

  // ✅ Load trending movies initially
  useEffect(() => {
    const loadInitial = async () => {
      setLoading(true);
      const trending = await fetchTrendingMovies("day");
      setMovies(trending);
      setLoading(false);
      setHasMore(true);
    };
    loadInitial();
  }, []);

  // ✅ Fetch more movies (next page)
  const loadMoreMovies = useCallback(async () => {
    if (loading || !hasMore) return;
    setLoading(true);

    const nextPage = page + 1;
    let newMovies = [];

    if (lastQuery) {
      newMovies = await searchMovies(lastQuery, nextPage);
    } else {
      newMovies = await fetchTrendingMovies("day", nextPage); // ✅ Pass page now
    }

    if (!newMovies || newMovies.length === 0) {
      setHasMore(false);
    } else {
      // ✅ Deduplicate across pages
      setMovies((prev) => {
        const combined = [...prev, ...newMovies];
        const unique = Array.from(
          new Map(combined.map((m) => [m.id, m])).values()
        );
        return unique;
      });
      setPage(nextPage);
    }

    setLoading(false);
  }, [page, lastQuery, hasMore, loading]);

  // ✅ Observe bottom sentinel div
  useEffect(() => {
    if (!observerRef.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore) {
          loadMoreMovies();
        }
      },
      { threshold: 1.0 }
    );

    observer.observe(observerRef.current);
    return () => observer.disconnect();
  }, [loadMoreMovies, hasMore]);

  // ✅ Handle search
  const handleSearch = async (query) => {
    if (!query) return;
    setLoading(true);
    const results = await searchMovies(query, 1);
    setMovies(results);
    setPage(1);
    setLastQuery(query);
    setHasMore(true);
    setLoading(false);
  };

  return (
    <FavoritesProvider>
      <div className="min-h-screen flex flex-col items-center px-6 py-10 bg-gray-900 text-white">
        <div className="w-full max-w-6xl flex flex-col items-center">
          <Header currentPage={route} setCurrentPage={setRoute} />

          {route === "home" && (
            <>
              <SearchBar onSearch={handleSearch} />
              <MovieGrid movies={movies} onOpen={(m) => setModalMovie(m)} />

              {/* 🔽 Sentinel div for infinite scroll */}
              <div ref={observerRef} className="h-10"></div>

              {loading && <Loader />}
              {!hasMore && (
                <p className="text-gray-400 mt-6">No more movies to load 🎬</p>
              )}
            </>
          )}

          {route === "favorites" && <FavoritesPage />}
        </div>
      </div>

      {modalMovie && (
        <MovieModal
          movie={modalMovie}
          apiKey=""
          onClose={() => setModalMovie(null)}
        />
      )}
    </FavoritesProvider>
  );
}
