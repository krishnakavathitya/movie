import React from "react";

import { useWatchlist } from "../context/WatchlistContext.";
import MovieCart from "../Component/MovieCart";

const Watchlist = () => {
  const { watchlist } = useWatchlist();

  return (
    <div className="bg-gray-900 min-h-screen text-white p-4">
      <h1 className="text-3xl font-bold text-center mb-6">🎥 My Watchlist</h1>

      {watchlist.length === 0 ? (
        <p className="text-center text-gray-400 text-lg mt-10">
          📭 No movies in your watchlist yet.
        </p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
          {watchlist.map((movie) => (
            <MovieCart key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Watchlist;
