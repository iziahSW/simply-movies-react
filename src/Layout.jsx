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
  }
  useEffect(() => {
    fetchMovies();
  }, []);

  return (
    <>
      <Nav setMovies={setMovies} />
      <main>
        <Outlet context={{ movies }} />
      </main>
      <footer>
        <p>Created by Simplified.org. Powered by OMDBapi.</p>
      </footer>
    </>
  );
}
