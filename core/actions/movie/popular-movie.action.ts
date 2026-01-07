import { movieApi } from "@/core/api/movie-api";
import { MovieDBResponse } from "@/infractructure/interfaces/moviedb-response";
import { MoviewMapper } from "@/infractructure/mappers/movie.mapper";

export const popularMovieAction = async () => {
  try {
    const { data } = await movieApi.get<MovieDBResponse>("/popular");
    /* console.log(JSON.stringify(data, null, 2)); */

    const movies = data.results.map(MoviewMapper.fromTheMovieDBToMovie);
    /*     console.log(movies); */

    return movies;
  } catch (error) {
    console.log(error);
    throw "cannot load now playing movies";
  }
};
