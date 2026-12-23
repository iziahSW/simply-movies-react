import React, { useEffect, useState, useRef } from "react";
import { useOutletContext } from "react-router";
import MovieCard from "./MovieCard.jsx";

export default function Home() {
  const { movies, setMovies } = useOutletContext();
  const defaultSortedMovies = useRef([...movies]);
  useEffect(() => {}, [movies]);

  function sortMovies(event) {
    event.preventDefault();
    const sortType = event.target.value;
    let moviesCopy = [...movies];
    if (sortType === "default") {
      console.log("default", defaultSortedMovies);
      moviesCopy = [...defaultSortedMovies.current];
    } else if (sortType === "a-z") {
      console.log("a-z");
      moviesCopy.sort((a, b) => a.Title.localeCompare(b.Title));
    } else if (sortType === "z-a") {
      console.log("z-a");
      moviesCopy.sort((a, b) => b.Title.localeCompare(a.Title));
    } else if (sortType === "newest") {
      console.log("newest first");
      moviesCopy.sort((a, b) => Number(b.Year) - Number(a.Year));
    } else if (sortType === "oldest") {
      console.log("oldest first");
      moviesCopy.sort((a, b) => Number(a.Year) - Number(b.Year));
    }
    setMovies([...moviesCopy]);
  }

  return (
    <>
      <div className="controls">
        <p id="resultsInfo" className="resultsInfo"></p>
        <div>
          <label htmlFor="sortSelect">Sort:</label>
          <select id="sortSelect" onChange={sortMovies}>
            <option value="default">Default</option>
            <option value="a-z">A - Z</option>
            <option value="z-a">Z - A</option>
            <option value="newest">Newest</option>
            <option value="oldest">Oldest</option>
          </select>
        </div>
      </div>

      <div className="movies-grid" id="moviesGrid">
        {movies.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} />
        ))}
      </div>
    </>
  );
}
