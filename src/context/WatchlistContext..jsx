import React, { createContext, useContext, useEffect } from "react";
import { useQueryClient, useQuery, useMutation } from "@tanstack/react-query";

const WATCHLIST_KEY = ["watchlist"];

const WatchlistContext = createContext();

export const WatchlistProvider = ({ children }) => {
  const queryClient = useQueryClient();

  const { data: watchlist = [] } = useQuery({
    queryKey: WATCHLIST_KEY,
    queryFn: () => {
      const saved = JSON.parse(localStorage.getItem("watchlist")) || [];
      return saved;
    },
  });

  useEffect(() => {
    localStorage.setItem("watchlist", JSON.stringify(watchlist));
  }, [watchlist]);
 
  const addToWatchlist = useMutation({
    mutationFn: async (movie) => movie,
    onMutate: (movie) => {
   
      queryClient.setQueryData(WATCHLIST_KEY, (old = []) => {
        if (old.some((m) => m.id === movie.id)) return old;
        return [...old, movie];
      });
    },
  });

  const removeFromWatchlist = useMutation({
    mutationFn: async (id) => id,
    onMutate: (id) => {
      queryClient.setQueryData(WATCHLIST_KEY, (old = []) =>
        old.filter((m) => m.id !== id)
      );
    },
  });

  const isInWatchlist = (id) =>
    watchlist?.some((m) => m.id === id);

  return (
    <WatchlistContext.Provider
      value={{
        watchlist,
        addToWatchlist: addToWatchlist.mutate,
        removeFromWatchlist: removeFromWatchlist.mutate,
        isInWatchlist,
      }}
    >
      {children}
    </WatchlistContext.Provider>
  );
};

export const useWatchlist = () => useContext(WatchlistContext);
