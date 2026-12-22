import React from "react";

export default function Nav() {
  async function handleSearch(event) {
    event.preventDefault();
    showLoading();
    query = event.target.searchQuery.value;
    moviesDefaultSort = await fetchMovies(query);
    hideLoading();
    renderMovies(moviesDefaultSort, query);
  }

  async function fetchMovies(title) {
    const moviesRaw = await fetch(
      `https://www.omdbapi.com/?apikey=ad46143b&s=${title}`,
    );
    const moviesRes = await moviesRaw.json();
    return moviesRes.Search;
  }
  return (
    <nav>
      <div class="logo">
        <img
          src="./assets/fes-logo.png"
          alt=""
          class="logo__img"
          width="50px"
        />
        <div class="logo__title">
          <span>Simply</span> Movies
        </div>
      </div>
      <form class="search-form" id="searchForm" onsubmit="handleSearch(event)">
        <div class="search-form__group">
          <input
            name="searchQuery"
            class="search-form__input"
            type="text"
            id="searchInput"
            placeholder="Search movies..."
            required
          />
          <button class="search-form__button" type="submit" aria-label="Search">
            <svg
              class="search-form__icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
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
