import React from "react";

const GenreFilter = ({ genres, selectedGenres, toggleGenre }) => {
  return (
    <div className="flex flex-wrap gap-2 mb-4">
      <button
        className={`px-3 py-1 rounded-md font-semibold ${
          selectedGenres.length === 0
            ? "bg-sky-600 text-white"
            : "bg-gray-700 text-white"
        }`}
        onClick={() => toggleGenre("all")}
      >
        All Genres
      </button>

      {genres?.map((genre) => (
        <button
          key={genre.id}
          className={`px-3 py-1 rounded-md font-semibold ${
            selectedGenres.includes(genre.id)
              ? "bg-sky-600 text-white"
              : "bg-gray-700 text-white"
          }`}
          onClick={() => toggleGenre(genre.id)}
        >
          {genre.name}
        </button>
      ))}
    </div>
  );
};

export default GenreFilter;
