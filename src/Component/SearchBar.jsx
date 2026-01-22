import { useQuery } from "@tanstack/react-query";
import { searchMovie } from "../API/Api";
import { useEffect, useState } from "react";

const SearchBar = ({ onSearchResults }) => {
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");

  useEffect(() => {
    const handler = setTimeout(() => setDebouncedQuery(query), 100);
    return () => clearTimeout(handler);
  }, [query]);

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["searchMovie", debouncedQuery],
    queryFn: () => searchMovie(debouncedQuery, 1),
   enabled: debouncedQuery.trim().length >= 3,
    staleTime: 1000 * 60 * 2, 
  });

  useEffect(() => {
    let cancelled = false;

    if (debouncedQuery.length < 3) {
      onSearchResults(null);
      return;
    }

    if (data && !cancelled) {
      onSearchResults({
        query: debouncedQuery,
        results: data.results,
        total_pages: data.total_pages,
        current_page: 1,
      });
    }

    return () => {
      cancelled = true;
    };
  
  }, [data, debouncedQuery]);

  return (
    <div className="p-4 bg-gray-900 text-white">
      <input
        type="text"
        placeholder="🔎 Search for movies (min 3 letters)..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-full p-2 rounded-md border border-gray-600 bg-gray-800 text-white placeholder-gray-400 focus:outline-none"
      />
      
      {isLoading && <p className="text-gray-400 text-sm mt-2">Searching...</p>}
      {isError && (
        <p className="text-red-500 text-sm mt-2">
          Error: {error?.message || "Failed to fetch movies"}
        </p>
      )}
    </div>
  );
};

export default SearchBar;
