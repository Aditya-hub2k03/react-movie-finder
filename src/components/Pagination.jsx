import React from "react";

export default function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null;
  const canPrev = page > 1;
  const canNext = page < Math.min(totalPages, 500); // TMDB caps at 500

  return (
    <div className="flex items-center gap-3 mt-6">
      <button
        disabled={!canPrev}
        onClick={() => onChange(page - 1)}
        className={`px-3 py-1 rounded-md ${canPrev ? "bg-gray-800 hover:bg-gray-700" : "bg-gray-700 cursor-not-allowed"}`}
      >
        ◀ Prev
      </button>
      <span className="text-sm text-gray-300">
        Page <strong>{page}</strong> of <strong>{Math.min(totalPages, 500)}</strong>
      </span>
      <button
        disabled={!canNext}
        onClick={() => onChange(page + 1)}
        className={`px-3 py-1 rounded-md ${canNext ? "bg-gray-800 hover:bg-gray-700" : "bg-gray-700 cursor-not-allowed"}`}
      >
        Next ▶
      </button>
    </div>
  );
}
