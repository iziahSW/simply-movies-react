import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import axios from "axios";

export default function MovieDetails() {
  const { movieId } = useParams();
  const [loading, setLoading] = useState(true);
  const [movie, setMovie] = useState(undefined);
  const [isBadImg, setIsBadImg] = useState(false);

  async function fetchMovieDetails() {
    setLoading(true);
    console.log("runs");
    const { data } =
      await axios.get(`https://www.omdbapi.com/?i=${movieId}&apikey=ad46143b
`);
    console.log(data);
    setMovie(data);
    setLoading(false);
  }

  useEffect(() => {
    fetchMovieDetails();
  }, [movieId]);

  return (
    <div className="movie-details__container">
      <div className="movie-details__back">
        <Link to="/">
          <a className="movie-details__back-link">← Back</a>
        </Link>
      </div>
      <div className="movie-details__content">
        {!loading ? (
          <>
            <div className="movie-details__poster--wrapper">
              {!isBadImg && movie.Poster !== "N/A" ? (
                <img
                  src={movie.Poster}
                  alt=""
                  className="movie-details__poster"
                  onError={() => setIsBadImg(true)}
                />
              ) : (
                <div className="movie-details__poster-placeholder">
                  {" "}
                  Image Unvailable
                </div>
              )}
              <div className="movie-details__info">
                <h1 className="movie-details__title">{movie.Title}</h1>
                <p className="movie-details__year">
                  <strong>Year:</strong> {movie.Year}
                </p>
                <p className="movie-details__rating">
                  <strong>Rating:</strong> {movie.imdbRating}/10
                </p>
                <p className="movie-details__released">
                  <strong>Released:</strong> {movie.Released}
                </p>
              </div>
            </div>
            <div className="movie-details__text--wrapper">
              <div className="movie-details__detail">
                <h3>Genre</h3>
                <p>{movie.Genre}</p>
              </div>
              <div className="movie-details__detail">
                <h3>Writer</h3>
                <p>{movie.Writer}</p>
              </div>
              <div className="movie-details__detail">
                <h3>Actors</h3>
                <p>{movie.Actors}</p>
              </div>
              <div className="movie-details__detail">
                <h3>Plot</h3>
                <p>{movie.Plot}</p>
              </div>
              <div className="movie-details__detail">
                <h3>Language</h3>
                <p>{movie.Language}</p>
              </div>
              <div className="movie-details__detail">
                <h3>Awards</h3>
                <p>{movie.Awards}</p>
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="movie-details__poster--wrapper">
              <div className="movie-details__poster--skeleton"></div>
              <div className="movie-details__info--skeleton">
                <div className="movie-details__title--skeleton"></div>
                <div className="movie-details__info-line--skeleton"></div>
                <div className="movie-details__info-line--skeleton"></div>
                <div className="movie-details__info-line--skeleton"></div>
              </div>
            </div>
            <div className="movie-details__text--wrapper">
              {new Array(6).fill(0).map((_, index) => (
                <div className="movie-details__detail--skeleton" key={index}>
                  <div className="movie-details__detail-title--skeleton"></div>
                  <div className="movie-details__detail-text--skeleton"></div>
                  <div className="movie-details__detail-text--skeleton"></div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
