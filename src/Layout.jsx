import React, { useEffect, useState, useRef } from "react";
import Nav from "./Nav.jsx";
import { Outlet } from "react-router";
import axios from "axios";
export default function Layout() {
  const defaultSortedMovies = useRef([]);

  const [movies, setMovies] = useState([]);
  async function fetchMovies(query) {
    const { data } = await axios.get(
      `https://www.omdbapi.com/?s=${query}&apikey=ad46143b`,
    );
    defaultSortedMovies.current = [...data.Search];
    setMovies(data.Search);
  }
  useEffect(() => {}, []);

  return (
    <>
      <Nav fetchMovies={fetchMovies} />
      <main>
        <Outlet context={{ movies, defaultSortedMovies, setMovies }} />
      </main>
      <footer>
        <p>Created by Simplified.org. Powered by OMDBapi.</p>
      </footer>
    </>
  );
}
