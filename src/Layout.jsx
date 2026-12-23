import React, { useEffect, useState, useRef } from "react";
import Nav from "./Nav.jsx";
import { Outlet } from "react-router";
import axios from "axios";
export default function Layout() {
  const defaultSortedMovies = useRef([]);

  const [movies, setMovies] = useState([]);
  const [sortCriteria, setSortCriteria] = useState("default");

  async function fetchMovies(query) {
    const { data } = await axios.get(
      `https://www.omdbapi.com/?s=${query}&apikey=ad46143b`,
    );
    defaultSortedMovies.current = [...data.Search];
    setMovies(data.Search);
    setSortCriteria("default");
  }
  useEffect(() => {}, []);

  return (
    <>
      <Nav fetchMovies={fetchMovies} />
      <main>
        <Outlet
          context={{
            movies,
            defaultSortedMovies,
            setMovies,
            sortCriteria,
            setSortCriteria,
          }}
        />
      </main>
      <footer>
        <p>Created by Simplified.org. Powered by OMDBapi.</p>
      </footer>
    </>
  );
}
