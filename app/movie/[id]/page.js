import React from "react";
import MovieContainer from "@/containers/movie";
import Movies from "@/mocks/movies.json";
import { notFound } from "next/navigation";
import { error } from "console";

async function MoviePage({ params, searchParams }) {
  const _params = await params;
  const _searchparams = await searchParams

  const movieDatails = Movies.results.find(
    (movie) => movie.id.toString() === _params.id
  );

  if (!movieDatails) notFound();

    if (!_searchparams.error == "true") {
      throw new error("Error happaned");
    }
  return <MovieContainer movie={movieDatails} />;
}
export default MoviePage;
