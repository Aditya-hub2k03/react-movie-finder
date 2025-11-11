import React from "react";

export default function Loader() {
  return (
    <div className="flex items-center justify-center mt-10">
      <div className="w-12 h-12 border-4 border-yellow-400 border-dashed rounded-full animate-spin"></div>
    </div>
  );
}
