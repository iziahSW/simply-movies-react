import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";

export default function Nav({ fetchMovies }) {
  const [query, setQuery] = useState("Joseph");

  const { pathname } = useLocation();
  const navigate = useNavigate();
  useEffect(() => {
    fetchMovies(query);
  }, [query]);

  function handleSearch(event) {
    event.preventDefault();
    console.log("current path:", pathname);
    const searchQuery = event.target.searchQuery.value;
    setQuery(searchQuery);
    if (pathname !== "/") navigate("/");
  }

  return (
    <nav>
      <div className="logo">
        <img
          src="./assets/fes-logo.png"
          alt=""
          className="logo__img"
          width="50px"
        />
        <div className="logo__title">
          <span>Simply</span> Movies
        </div>
      </div>
      <form className="search-form" id="searchForm" onSubmit={handleSearch}>
        <div className="search-form__group">
          <input
            name="searchQuery"
            className="search-form__input"
            type="text"
            id="searchInput"
            placeholder="Search movies..."
            required
          />
          <button
            className="search-form__button"
            type="submit"
            aria-label="Search"
          >
            <svg
              className="search-form__icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="7"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </button>
        </div>
      </form>
    </nav>
  );
}
