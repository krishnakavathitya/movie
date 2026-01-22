import React from "react";
import { useParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { fetchMovieDetails, fetchMovieCredits } from "../API/Api";

const MovieDetails = () => {
  const { id } = useParams();


  const {
    data: movie,  isLoading: isMovieLoading, isError: isMovieError, error: movieError,} = useQuery({
    queryKey: ["movieDetails", id],
    queryFn: () => fetchMovieDetails(id),
  }); 


  const {
    data: cast, isLoading: isCastLoading, isError: isCastError, error: castError,} = useQuery({
    queryKey: ["movieCredits", id],
    queryFn: () => fetchMovieCredits(id),
  });

  if (isMovieLoading || isCastLoading)
    return <p className="text-center text-gray-400 mt-10">Loading...</p>;

  if (isMovieError || isCastError)
    return (
      <p className="text-center text-red-500 mt-10">
        {movieError?.message || castError?.message || "Movie not found."}
      </p>
    );

  if (!movie) {
    return (
      <div className="text-center text-gray-400 mt-10">
        <p>Movie not found or invalid ID.</p>
        <Link to="/" className="text-blue-400 underline">
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-gray-900 min-h-screen text-white p-6">
      <Link to="/" className="text-blue-400 underline mb-4 inline-block">
        ← Back to Popular
      </Link>

      <div className="flex flex-col md:flex-row gap-8">

        <img
          src={
            movie.poster_path
              ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
              : "https://via.placeholder.com/500x750?text=No+Image"
          }
          alt={movie.title}
          className="rounded-lg shadow-lg w-full md:w-1/4"
        />

        <div className="flex-1">
          <h1 className="text-3xl font-bold mb-2">{movie.title}</h1>
          <p className="mb-4">{movie.overview || "No description available."}</p>

          <div className="grid grid-cols-2 gap-2 text-gray-300 text-sm">
            <p>
              <span className="font-semibold">Release Date:</span>{" "}
              📅 {movie.release_date}
            </p>
            <p>
              <span className="font-semibold">Runtime:</span>{" "}
              {movie.runtime ? `${movie.runtime} min` : "N/A"}
            </p>
            <p>
              <span className="font-semibold">Budget:</span>{" "}
              {movie.budget
                ? `$${movie.budget.toLocaleString()}`
                : "Not Available"}
            </p>
            <p>
              <span className="font-semibold">Genres:</span>{" "}
              {movie.genres?.map((g) => g.name).join(", ")}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-10">
        <h2 className="text-2xl font-semibold mb-4">🎭 Top Cast</h2>

        {cast && cast.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6 gap-4">
            {cast.map((member) => (
              <div
                key={member.cast_id}
                className="bg-gray-800 rounded-lg p-2 shadow-md text-center"
              >
                <img
                  src={
                    member.profile_path
                      ? `https://image.tmdb.org/t/p/w200${member.profile_path}`
                      : "https://via.placeholder.com/200x300?text=No+Image"
                  }
                  alt={member.name}
                  className="rounded-md w-full h-36 object-cover mb-2"
                />
                <h3 className="text-white text-sm font-semibold truncate">
                  {member.name}
                </h3>
                <p className="text-gray-400 text-xs">
                  as {member.character || "Unknown"}
                </p>
              </div>
            ))}
          </div>
        ) : (

          <p className="text-gray-400 text-center">No cast available for this movie.</p>
        )}
      </div>

    </div>
  );
};

export default MovieDetails;



