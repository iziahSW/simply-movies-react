import React, { useEffect, useState, useRef } from "react";
import { useOutletContext, Link } from "react-router";
import MovieCard from "./MovieCard.jsx";

export default function Home() {
  const {
    movies,
    setMovies,
    defaultSortedMovies,
    sortCriteria,
    setSortCriteria,
    loading,
  } = useOutletContext();
  useEffect(() => {}, [movies, sortCriteria, loading]);

  function sortMovies(event) {
    event.preventDefault();
    const sortType = event.target.value;
    setSortCriteria(sortType);
    let moviesCopy = [...defaultSortedMovies.current];
    if (sortType === "default") {
      console.log("default", defaultSortedMovies);
    } else if (sortType === "a-z") {
      console.log("a-z");
      moviesCopy.sort((a, b) => a.Title.localeCompare(b.Title));
    } else if (sortType === "z-a") {
      console.log("z-a");
      moviesCopy.sort((a, b) => b.Title.localeCompare(a.Title));
    } else if (sortType === "newest") {
      console.log("newest first");
      moviesCopy.sort((a, b) => parseInt(b.Year) - parseInt(a.Year));
    } else if (sortType === "oldest") {
      console.log("oldest first");
      moviesCopy.sort((a, b) => parseInt(a.Year) - parseInt(b.Year));
    }
    console.log(moviesCopy, "movies copy");
    setMovies([...moviesCopy]);
  }

  return (
    <>
      <div className="controls">
        <p id="resultsInfo" className="resultsInfo"></p>
        <div>
          <label htmlFor="sortSelect">Sort:</label>
          <select id="sortSelect" value={sortCriteria} onChange={sortMovies}>
            <option value="default">Default</option>
            <option value="a-z">A - Z</option>
            <option value="z-a">Z - A</option>
            <option value="newest">Newest</option>
            <option value="oldest">Oldest</option>
          </select>
        </div>
      </div>

      <div className="movies-grid" id="moviesGrid">
        {!loading
          ? movies.map((movie) => (
              <Link to={`/${movie.imdbID}`}>
                <MovieCard key={movie.imdbID} movie={movie} />
              </Link>
            ))
          : new Array(5).fill(0).map((skeleton, index) => (
              <div className="movie-card--skeleton" key={index}>
                <div className="movie-card__img--skeleton"></div>
                <div className="movie-card__title--skeleton"></div>
                <div className="movie-card__year--skeleton"></div>
              </div>
            ))}
      </div>
    </>
  );
}
