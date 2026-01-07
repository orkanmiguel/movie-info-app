import { movieApi } from "@/core/api/movie-api";
import { CompleteMovie } from "@/infractructure/interfaces/movie.interface";
import { MovieDBMovieResponse } from "@/infractructure/interfaces/moviedb-movie.response";
import { MoviewMapper } from "@/infractructure/mappers/movie.mapper";

export const getMovieByIdActions = async (
  id: number | string
): Promise<CompleteMovie> => {
  try {
    const { data } = await movieApi.get<MovieDBMovieResponse>(`/${id}`);
    /* console.log(JSON.stringify(data, null, 2)); */

    /* const movies = data.results.map(MoviewMapper.fromTheMovieDBToMovie); */
    console.log("Pelicula - HTTP cargada");

    return MoviewMapper.fromtheMovieDBToCompleteMovie(data);
  } catch (error) {
    console.log(error);
    throw "cannot load now playing movies";
  }
};
