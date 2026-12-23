import React, { useState } from "react";

export default function MovieCard({ movie }) {
  const [isBadImg, setIsBadImg] = useState(false);
  function handleBadImg(e) {
    setIsBadImg(true);
  }
  function movieHTML(movie) {
    if (!isBadImg && movie.Poster !== "N/A") {
      return (
        <div className="movie-card">
          <img
            onError={() => setIsBadImg(true)}
            className="movie-card__img"
            src={movie.Poster}
            alt=""
          />
          <h2 className="movie-card__title">{movie.Title}</h2>
          <p className="movie-card__year">{movie.Year}</p>
        </div>
      );
    } else
      return (
        <div className="movie-card">
          {noPosterHTML()}
          <h2 className="movie-card__title">{movie.Title}</h2>
          <p className="movie-card__year">{movie.Year}</p>
        </div>
      );
  }

  function noPosterHTML() {
    return (
      <div className="movie-card__poster-placeholder">
        Movie Poster
        <br />
        Not Available
      </div>
    );
  }
  return movieHTML(movie);
}
