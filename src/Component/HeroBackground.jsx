import React, { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchHeroBackgroundMovies } from "../API/Api";
import { Loader2 } from "lucide-react";

const IMAGE_BASE = "https://image.tmdb.org/t/p/original";

const HeroBackground = React.memo(() => {
  const { data, isLoading, isError, error, isFetching } = useQuery({
    queryKey: ["heroBackgroundMovies"],
    queryFn: fetchHeroBackgroundMovies,
    refetchInterval: 1000 * 60 * 10,
    refetchOnWindowFocus: true,
    staleTime: 1000 * 60 * 5, // Add staleTime to reduce unnecessary fetches
  });

  const [heroMovie, setHeroMovie] = useState(null);
  const [lastMovie, setLastMovie] = useState(null);

  
  useEffect(() => {
    if (data && data.length > 0) {
      let newMovie = null;
      do {
        newMovie = data[Math.floor(Math.random() * data.length)];
      } while (newMovie?.id === lastMovie?.id);

      setHeroMovie(newMovie);
      setLastMovie(newMovie);
    }
  }, [data]);

  if (isLoading)
    return (
      <div className="flex items-center justify-center h-[45vh] bg-gray-900 text-white">
        <Loader2 className="w-8 h-8 animate-spin text-sky-400" />
      </div>
    );

  if (isError)
    return (
      <div className="flex items-center justify-center h-[45vh] bg-gray-900 text-red-400">
        <p>Error: {error.message}</p>
      </div>
    );

  const imageUrl = heroMovie ? `${IMAGE_BASE}${heroMovie.backdrop_path}` : null;

  return (
    <section className="relative w-full h-[40vh] sm:h-[45vh] md:h-[50vh] overflow-hidden flex items-center justify-center bg-black text-white">
      {imageUrl && (
        <img
          src={imageUrl}
          alt={heroMovie?.title}
          className="absolute inset-0 w-full h-full object-cover object-center brightness-90 transition-all duration-700 ease-in-out"
        />
      )}

      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-black/95" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/60" />

      <div className="relative z-10 text-center px-4 sm:px-8 md:px-12 max-w-2xl bg-white/5 backdrop-blur-md rounded-xl border border-white/10 p-4 md:p-8 shadow-xl">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight mb-2 text-white drop-shadow-lg">
          Welcome to <span className="text-sky-400">MovieVerse 🎥</span>
        </h1>
        <p className="text-gray-200 text-lg sm:text-base md:text-lg leading-relaxed">
      Discover movies that inspire, entertain, and captivate — all in one place.
        </p>

        {heroMovie && (
          <>
            <p className="mt-3 text-xs sm:text-sm md:text-base text-sky-300 italic">
              Now Featuring:{" "}
              <span className="font-semibold text-white">{heroMovie.title}</span>
            </p>
          </>
        )}
      </div>

      {isFetching && (
        <div className="absolute bottom-3 right-4 text-[10px] sm:text-xs bg-black/50 px-3 py-1.5 rounded-full flex items-center gap-1.5 backdrop-blur-md border border-white/10">
          <Loader2 className="w-3.5 h-3.5 animate-spin text-sky-400" />
          <span>Refreshing...</span>
        </div>
      )}
    </section>
  );
});

export default HeroBackground;
