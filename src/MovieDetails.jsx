import React from "react";
import { useParams } from "react-router";

export default function MovieDetails() {
  const { movieId } = useParams();
  return <div>MovieDetails: {movieId}</div>;
}
