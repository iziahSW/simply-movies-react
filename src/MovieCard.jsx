import React from "react";

export default function MovieCard({ movie }) {
  function movieHTML(movie) {
    const poster = movie.Poster !== "N/A" ? movie.Poster : "";
    if (poster) {
      return `          
      <div class="movie-card">
        <img
          class="movie-card__img"
          src="${movie.Poster}"
          alt=""
        />
        <h2 class="movie-card__title">${movie.Title}</h2>
        <p class="movie-card__year">${movie.Year}</p>
      </div>
    `;
    }
    return `
    <div class="movie-card">
    ${noPosterHTML()}
\    <h2 class="movie-card__title">${movie.Title}</h2>
    <p class="movie-card__year">${movie.Year}</p>
  </div>
  `;
  }

  function noPosterHTML() {
    return `        
    <div class="movie-card__poster-placeholder">
      Movie Poster<br />Not Available
    </div>
    `;
  }
  return MovieHTML(movie);
}
