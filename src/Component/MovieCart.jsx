import React from "react";  
import { Link } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { fetchMovieDetails } from "../API/Api";
import { useWatchlist } from "../context/WatchlistContext.";

const MovieCart = ({ movie }) => {
  const queryClient = useQueryClient(); 

  const { addToWatchlist, removeFromWatchlist, isInWatchlist } = useWatchlist();
  const inList = isInWatchlist(movie.id);
  
 const handlePrefetch = () => {
  queryClient.prefetchQuery({
    queryKey: ["movieDetails", movie.id],
    queryFn: () => fetchMovieDetails(movie.id),
    staleTime: 1000 * 60 * 1, 
  });
};

  return (
   <div
  className="bg-gray-800 rounded-lg hover:scale-105 transition cursor-pointer shadow-md"
  onMouseEnter={handlePrefetch}
>
  <Link
    to={`/movie/${movie.id}`}
    // onClick={handlePrefetch} 
  >
    <img
      src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
      alt={movie.title}
      className="rounded-t-lg w-full h-80 object-cover"
    />
    <div className="p-2">
      <h3 className="text-white font-semibold text-lg truncate">{movie.title}</h3>
      <p className="text-sm text-gray-400">
        ⭐ {movie.vote_average ? movie.vote_average.toFixed(1) : "N/A"}
      </p>
    </div>
  </Link>

<button
  onClick={(e) => {
    e.stopPropagation(); 
    inList ? removeFromWatchlist(movie.id) : addToWatchlist(movie);
  }}
  className={`w-full py-1 rounded-md text-sm font-medium ${
    inList ? "bg-green-600 text-white" : "bg-sky-600 text-white"
  }`}
>
  {inList ? "✔ In Watchlist" : "+ Add to Watchlist"}
</button>
    </div>
  );
};

export default MovieCart;
