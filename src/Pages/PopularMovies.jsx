import React, { useState, useEffect, useRef, useMemo } from "react";
import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import {fetchPopularMovies, fetchGenres, fetchMoviesByGenres, searchMovie} from "../API/Api";
import SearchBar from "../Component/SearchBar";
import MovieCart from "../Component/MovieCart";
import GenreFilter from "../Component/GenreFilter";
import { Loader2 } from "lucide-react";
import HeroBackground from "../Component/HeroBackground";

const PopularMovies = () => {
  const [searchData, setSearchData] = useState(null);
  const [displayedSearchResults, setDisplayedSearchResults] = useState([]);
  const [selectedGenres, setSelectedGenres] = useState([]);
  const [enableAutoScroll, setEnableAutoScroll] = useState(false);
  const observerTarget = useRef(null);

  const { data: genresData, isLoading: genresLoading } = useQuery({
    queryKey: ["genres"],
    queryFn: fetchGenres,
    staleTime: 1000 * 60 * 60,
  });

  const { data, isLoading, isError, error, fetchNextPage, hasNextPage, isFetchingNextPage, isFetching } = useInfiniteQuery({
    queryKey: ["movies", selectedGenres],
    queryFn: ({ pageParam = 1 }) =>
      selectedGenres.length > 0
        ? fetchMoviesByGenres(selectedGenres, pageParam)
        : fetchPopularMovies({ pageParam }),
    getNextPageParam: (lastPage) => {
      if (!lastPage || !lastPage.page || !lastPage.total_pages) return undefined;
      return lastPage.page < lastPage.total_pages
        ? lastPage.page + 1
        : undefined;
    },
    refetchOnWindowFocus: false,
  });

  const allMovies = data?.pages?.flatMap((p) => p.results || []) || [];
  const uniqueMovies = useMemo(() => 
    Array.from(new Map(allMovies.map((m) => [m.id, m])).values()),
    [allMovies]
  );

  useEffect(() => {
    if (searchData && searchData.results) {
      setDisplayedSearchResults(searchData.results);
    } else {
      setDisplayedSearchResults([]);
    }
  }, [searchData]);

  useEffect(() => {
    if (!enableAutoScroll || !hasNextPage || isFetchingNextPage) return;

    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !isFetchingNextPage) {
        fetchNextPage();
      }
    });

    const target = observerTarget.current;
    if (target) observer.observe(target);

    return () => {
      if (target) observer.unobserve(target);
    };
  }, [enableAutoScroll, hasNextPage, isFetchingNextPage, fetchNextPage]);

  useEffect(() => {
    setEnableAutoScroll(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [selectedGenres]);

  const toggleGenre = (id) => {     
    if (id === "all") setSelectedGenres([]);
    else if (selectedGenres.includes(id))
      setSelectedGenres(selectedGenres.filter((g) => g !== id));
    else setSelectedGenres([...selectedGenres, id]);
  };

  const handleSearchResults = (data) => {
    setSearchData(data);
  };

  const loadMoreSearchResults = async () => {
    if (!searchData || searchData.current_page >= searchData.total_pages) return;

    const nextPage = searchData.current_page + 1;
    const nextData = await searchMovie(searchData.query, nextPage);

    const updatedResults = [...searchData.results, ...nextData.results];

    setSearchData({
      ...searchData,
      results: updatedResults,
      current_page: nextPage,
      total_pages: nextData.total_pages,
    });
  };

  if (isLoading || genresLoading)
    return (
      <div className="text-center py-10">
        <Loader2 className="mx-auto animate-spin text-sky-500 w-10 h-10" />
        <p>Loading movies...</p>
      </div>
    );

  if (isError)
    return (
      <p className="text-center text-red-500 mt-10">
        Error: {error?.message || "Something went wrong"}
      </p>
    );

  const moviesToShow =
    searchData && searchData.results?.length > 0
      ? displayedSearchResults
      : uniqueMovies;

  const totalLoaded = searchData
    ? searchData.results?.length || 0
    : uniqueMovies.length;
  
  return (
    <div className="bg-gray-900 min-h-screen text-white pb-10">
      <h1 className="text-3xl font-bold text-center p-2">🎬 Movie Explorer</h1>

      {/* HeroBackground is now completely isolated and won't refresh */}
      <HeroBackground />

      {isFetching && !isLoading && (
        <span className="text-sm text-gray-300 bg-gray-800 px-3 py-1 rounded-full flex items-center gap-2 mx-auto w-fit">
          <Loader2 className="w-4 h-4 animate-spin text-sky-400" />
          Updating…
        </span>
      )}

      {/* Search */}
      <SearchBar onSearchResults={handleSearchResults} />

      <div className="flex flex-col md:flex-row max-w-7xl mx-auto gap-6 px-4">
        {/* Sidebar */}
        <aside className="md:w-1/4 lg:w-1/5 bg-gray-800 p-4 rounded-lg h-fit top-4">
          <h2 className="text-xl font-semibold mb-3">Filter by Genre</h2>
          <GenreFilter
            genres={genresData}
            selectedGenres={selectedGenres}
            toggleGenre={toggleGenre}
          />
        </aside>

        {/* Main Grid */}
        <main className="flex-1">
          {searchData && searchData.results?.length === 0 ? (
            <p className="text-center text-gray-400 mt-10">
              ❌ No movies matched your search.
            </p>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 gap-5">
              {moviesToShow.map(
                (movie) => movie && <MovieCart key={movie.id} movie={movie} />
              )}
            </div>
          )}

          <p className="text-center text-gray-400 mt-4 mb-6">
            Total Movies Loaded: {totalLoaded}
            {enableAutoScroll && !searchData && " (Auto-scroll active ✓)"}
          </p>

          {searchData &&
            searchData.results?.length > 20 && 
            searchData.current_page < searchData.total_pages && (
              <div className="flex justify-center mt-6 mb-8">
                <button
                  onClick={loadMoreSearchResults}
                  className="bg-sky-600 hover:bg-sky-700 transition text-white font-semibold py-2 px-6 rounded-lg shadow-md"
                >
                  Load More
                </button>
              </div>
            )}

          {!searchData && hasNextPage && !isFetchingNextPage && (
            <div className="flex justify-center mt-6 mb-8">
              <button
                onClick={() => {
                  setEnableAutoScroll(true);
                  fetchNextPage();
                }}
                className="bg-sky-600 hover:bg-sky-700 transition text-white font-semibold py-2 px-6 rounded-lg shadow-md"
              >
                {enableAutoScroll
                  ? "Load More"
                  : "Load More & Enable Auto-Scroll"}
              </button>
            </div>
          )}

          {!searchData && enableAutoScroll && (
            <div ref={observerTarget} className="h-20 w-full mt-5" />
          )}

          {!searchData && !hasNextPage && (
            <p className="text-center text-gray-400 mt-6 mb-8">
              🎉 All movies loaded ({uniqueMovies.length})
            </p>
          )}
        </main>
      </div>
    </div>
  );
};

export default PopularMovies;