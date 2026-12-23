import React from "react";

export default function MovieCard({ movie }) {
  function movieHTML(movie) {
    const poster = movie.Poster !== "N/A" ? movie.Poster : "";
    if (poster) {
      return (
        <div className="movie-card">
          <img className="movie-card__img" src={movie.Poster} alt="" />
          <h2 className="movie-card__title">{movie.Title}</h2>
          <p className="movie-card__year">{movie.Year}</p>
        </div>
      );
    }
    return (
      <div className="movie-card">
        {() => noPosterHTML()}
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
