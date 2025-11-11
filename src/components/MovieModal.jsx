import React, { useEffect, useState } from "react";

export default function MovieModal({ movie, apiKey, onClose }) {
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let ignore = false;
    async function load() {
      try {
        const res = await fetch(`https://api.themoviedb.org/3/movie/${movie.id}?api_key=${apiKey}&append_to_response=videos`);
        const data = await res.json();
        if (!ignore) setDetails(data);
      } catch (e) {
        if (!ignore) setDetails(null);
      } finally {
        if (!ignore) setLoading(false);
      }
    }
    load();
    return () => { ignore = true; };
  }, [movie.id, apiKey]);

  const trailer = details?.videos?.results?.find(v => v.site === "YouTube" && v.type === "Trailer");

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-gray-900 text-white rounded-xl max-w-3xl w-full overflow-hidden">
        <div className="flex justify-between items-center p-4 border-b border-gray-800">
          <h2 className="text-xl font-semibold">{movie.title}</h2>
          <button onClick={onClose} className="px-3 py-1 bg-gray-800 rounded-md hover:bg-gray-700">✖</button>
        </div>
        <div className="p-4">
          {loading && <p className="text-gray-400">Loading details…</p>}
          {!loading && details && (
            <div className="space-y-4">
              <p className="text-gray-300">{details.overview || "No overview available."}</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p><span className="text-gray-400">Release:</span> {details.release_date || "—"}</p>
                  <p><span className="text-gray-400">Runtime:</span> {details.runtime ? `${details.runtime} min` : "—"}</p>
                  <p><span className="text-gray-400">Rating:</span> {details.vote_average ? details.vote_average.toFixed(1) : "N/A"}</p>
                  <p><span className="text-gray-400">Genres:</span> {details.genres?.map(g => g.name).join(", ") || "—"}</p>
                </div>
                {trailer && (
                  <div className="aspect-video">
                    <iframe
                      src={`https://www.youtube.com/embed/${trailer.key}`}
                      title="Trailer"
                      className="w-full h-full rounded-md"
                      allowFullScreen
                    ></iframe>
                  </div>
                )}
              </div>
            </div>
          )}
          {!loading && !details && <p className="text-gray-400">Failed to load details.</p>}
        </div>
      </div>
    </div>
  );
}
