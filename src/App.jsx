
import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import PopularMovies from "./Pages/PopularMovies";
import MovieDetails from "./Component/MovieDetails";
import Watchlist from "./Pages/Watchlist";


const App = () => {
  return (
    <BrowserRouter>

      <nav className="bg-gray-800 text-white p-4 flex justify-between  ">
        <Link to="/" className="hover:text-blue-400">
          Home
        </Link>
        <Link to="/watchlist" className="hover:text-blue-400">
          Watchlist
        </Link>
      </nav>

      <Routes>
        <Route path="/" element={<PopularMovies />} />
        <Route
          path="/movie/:id"
          element={<MovieDetails key={window.location.pathname} />}
        />
        <Route path="/watchlist" element={<Watchlist />} />

      </Routes>

    </BrowserRouter>
  );
};

export default App;
