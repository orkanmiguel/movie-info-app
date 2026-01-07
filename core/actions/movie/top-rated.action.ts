import { movieApi } from "@/core/api/movie-api";
import { MovieDBResponse } from "@/infractructure/interfaces/moviedb-response";
import { MoviewMapper } from "@/infractructure/mappers/movie.mapper";

interface Options {
  page?: number;
  limit?: number;
}

export const topRatedMovieAction = async ({
  page = 1,
  limit = 10,
}: Options) => {
  try {
    const { data } = await movieApi.get<MovieDBResponse>("/top_rated", {
      params: { page: page },
    });
    /*     console.log(JSON.stringify(data, null, 2)); */

    const movies = data.results.map(MoviewMapper.fromTheMovieDBToMovie);
    /*     console.log(movies); */

    return movies;
  } catch (error) {
    console.log(error);
    throw "cannot load now playing movies";
  }
};
