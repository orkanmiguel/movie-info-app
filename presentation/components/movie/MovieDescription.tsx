import { Formatter } from "@/config/helpers/formatter";
import React from "react";
import { Text, View } from "react-native";

interface Props {
  movie: CompleteMovie;
}

export default function MovieDescription({ movie }: Props) {
  return (
    <View className="mx-5">
      <View className="flex flex-row">
        <Text>{movie.rating}</Text>
        <Text>- {movie.genres.join(",")}</Text>
      </View>
      <Text className="font-bold mt-5">Historia</Text>
      <Text className="font-bold mt-2">{movie.description}</Text>

      <Text className="font-bold mt-2 text-2xl">
        {Formatter.currency(movie.budget)}
      </Text>
    </View>
  );
}
