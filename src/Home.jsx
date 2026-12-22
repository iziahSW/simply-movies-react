import React, { useEffect, useState } from "react";
import { useOutletContext } from "react-router";
import MovieCard from "./MovieCard.jsx";

export default function Home() {
  const { movies } = useOutletContext();
  useEffect(() => {
    console.log("outletCtx:", movies);
  }, []);

  console.log("movies from Home context!:", movies);
  function sortMovies(event) {
    if (!moviesDefaultSort) return;
    event.preventDefault();
    const sortType = event.target.value;
    let moviesCopy = [...moviesDefaultSort];
    if (sortType === "default") {
      moviesCopy = moviesDefaultSort;
    } else if (sortType === "a-z") {
      moviesCopy.sort((a, b) => a.Title.localeCompare(b.Title));
    } else if (sortType === "z-a") {
      moviesCopy.sort((a, b) => b.Title.localeCompare(a.Title));
    } else if (sortType === "newest") {
      moviesCopy.sort((a, b) => Number(b.Year) - Number(a.Year));
    } else if (sortType === "oldest") {
      moviesCopy.sort((a, b) => Number(a.Year) - Number(b.Year));
    }
    renderMovies(moviesCopy, query);
  }

  return (
    <>
      <div class="controls">
        <p id="resultsInfo" class="resultsInfo"></p>
        <div>
          <label for="sortSelect">Sort:</label>
          <select id="sortSelect" onchange="sortMovies(event)">
            <option value="default">Default</option>
            <option value="a-z">A - Z</option>
            <option value="z-a">Z - A</option>
            <option value="newest">Newest</option>
            <option value="oldest">Oldest</option>
          </select>
        </div>
      </div>

      <div class="movies-grid" id="moviesGrid">
        {movies.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} />
        ))}
      </div>
    </>
  );
}
