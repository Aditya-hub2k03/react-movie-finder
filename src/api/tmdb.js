const API_KEY = ""; // Replace with your TMDB API key
const BASE_URL = "https://api.themoviedb.org/3";

/**
 * Fetch movies by category
 * Categories: now_playing, popular, top_rated, upcoming
 */
export const fetchMovies = async (category = "now_playing", page = 1) => {
  try {
    const response = await fetch(
      `${BASE_URL}/movie/${category}?api_key=${API_KEY}&language=en-US&page=${page}`
    );
    if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
    const data = await response.json();
    return data.results;
  } catch (error) {
    console.error("❌ Error fetching movies:", error);
    return [];
  }
};

/**
 * Fetch list of all movie genres
 */
export const fetchGenres = async () => {
  try {
    const response = await fetch(
      `${BASE_URL}/genre/movie/list?api_key=${API_KEY}&language=en-US`
    );
    if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
    const data = await response.json();
    return data.genres;
  } catch (error) {
    console.error("❌ Error fetching genres:", error);
    return [];
  }
};

/**
 * Search movies by text query
 */
export const searchMovies = async (query, page = 1) => {
  if (!query) return [];
  try {
    const response = await fetch(
      `${BASE_URL}/search/movie?api_key=${API_KEY}&language=en-US&query=${encodeURIComponent(
        query
      )}&page=${page}&include_adult=false`
    );
    if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
    const data = await response.json();
    return data.results;
  } catch (error) {
    console.error("❌ Error searching movies:", error);
    return [];
  }
};

/**
 * Fetch trending movies (timeWindow = "day" or "week")
 */
export const fetchTrendingMovies = async (timeWindow = "day", page = 1) => {
  try {
    const response = await fetch(
      `${BASE_URL}/trending/movie/${timeWindow}?api_key=${API_KEY}`
    );
    if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
    const data = await response.json();
    return data.results;
  } catch (error) {
    console.error("❌ Error fetching trending movies:", error);
    return [];
  }
};

/**
 * Fetch detailed information for a specific movie (includes trailers and cast)
 */
export const fetchMovieDetails = async (movieId) => {
  if (!movieId) return null;
  try {
    const response = await fetch(
      `${BASE_URL}/movie/${movieId}?api_key=${API_KEY}&language=en-US&append_to_response=videos,credits`
    );
    if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("❌ Error fetching movie details:", error);
    return null;
  }
};
