import React, { useEffect, useState } from "react";
import Nav from "./Nav.jsx";
import { Outlet } from "react-router";
import axios from "axios";
export default function Layout() {
  const [movies, setMovies] = useState([]);
  async function fetchMovies() {
    const { data } = await axios.get(
      "https://www.omdbapi.com/?s=Joseph&apikey=ad46143b",
    );
    setMovies(data.Search);
    console.log("movies:", movies);
    console.log(data.Search);
  }
  useEffect(() => {
    fetchMovies();
  }, []);

  return (
    <>
      <Nav />
      <main>
        <Outlet />
      </main>
      <footer>
        <p>Created by Simplified.org. Powered by OMDBapi.</p>
      </footer>
    </>
  );
}
