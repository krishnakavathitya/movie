import axios from "axios";

const API_KEY = "d6435a39aff1c877df2f0c39cfc380a2";

const api = axios.create({
baseURL: "https://api.themoviedb.org/3",
  params: {
    api_key: API_KEY,
  },
});

export const fetchPopularMovies = async ({ pageParam = 1 }) => {
  const res = await api.get(`/movie/popular`, { params: { page: pageParam } });
  const data = res.data;
  return {
    page: data.page || pageParam,
    results: data.results || [],
    total_pages: data.total_pages || 1,
  };
};

export const searchMovie = async (query, pageParam = 1) => {
  const res = await api.get(`/search/movie`, {
    params: { query, page: pageParam },
  });
  const data = res.data;
  return {
    query,
    page: data.page || pageParam,
    results: data.results || [],
    total_pages: data.total_pages || 1,
  };
};

export const fetchMovieDetails = async (id) => {
  const res = await api.get(`/movie/${id}`);
  return res.data;
};

export const fetchMovieCredits = async (id) => {
  const res = await api.get(`/movie/${id}/credits`);
  return res.data.cast.slice(0, 10);
};

export const fetchGenres = async () => {
  const res = await api.get(`/genre/movie/list`);
  return res.data.genres || [];
};

export const fetchMoviesByGenres = async (genreIds = [], pageParam = 1) => {
  const res = await api.get(`/discover/movie`, {
    params: {
      with_genres: genreIds.join(","),
      page: pageParam,
    },
  });
  const data = res.data;
  return {
    page: data.page || pageParam,
    results: data.results || [],
    total_pages: data.total_pages || 1,
  };
};

export const fetchHeroBackgroundMovies = async () => {
  const res = await api.get(`/movie/popular`, { params: { page: 1 } });
  const movies = res.data.results.filter((movie) => movie.backdrop_path);
  return movies;
};
