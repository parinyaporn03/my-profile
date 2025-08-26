<template>
  <v-main>
    <div class="flex flex-col gap-4">
      <h2 class="text-center">🌸 Hobby 🌸</h2>

      <h3>Movie <span class="text-2xl">🍿</span></h3>
      <v-row align="center" justify="center">
        <v-col
          v-for="(movie, i) in movies"
          :key="i"
          cols="4"
          class="d-flex justify-center"
        >
          <v-card elevation="24" max-width="262" class="rounded-lg">
            <v-carousel height="218" hide-delimiters>
              <v-carousel-item
                v-for="(img, i) in movie.src"
                :key="i"
                reverse-transition="fade-transition"
                transition="fade-transition"
              >
                <v-img
                  :src="require(`@/assets/${movie.path}/${img}.jpg`)"
                  height="100%"
                  tile
                />
                <div>{{ img }}</div>
              </v-carousel-item>
            </v-carousel>

            <v-list-item>
              <v-list-item-avatar>
                <v-img
                  :src="require(`@/assets/profile/${movie.profile}.jpg`)"
                ></v-img>
              </v-list-item-avatar>
              <v-list-item-content>
                <v-list-item-title>{{ movie.name }}</v-list-item-title>
                <v-rating
                  v-model="movie.rating"
                  length="5"
                  color="red lighten-3"
                  background-color="grey lighten-1"
                  small
                ></v-rating>
              </v-list-item-content>
            </v-list-item>
          </v-card>
        </v-col>
      </v-row>

      <h3 class="mt-4">Game <span class="text-2xl">🎮</span></h3>
      <v-row>
        <v-col cols="12" md="9">
          <v-card class="pa-2 h-full rounded-lg drop-shadow-lg" outlined tile>
            <v-img src="../assets/game/gag.jpg" class="h-full"> </v-img>
          </v-card>
        </v-col>
        <v-col cols="6" md="3">
          <v-card class="pa-2 rounded-lg mb-2" outlined tile>
            <v-img src="../assets/game/mc1.jpg"> </v-img>
          </v-card>
          <v-card class="pa-2 rounded-lg drop-shadow-lg" outlined tile>
            <v-img src="../assets/game/oc1.jpg"> </v-img>
          </v-card>
        </v-col>
      </v-row>
    </div>
  </v-main>
</template>

<script>
export default {
  data() {
    return {
      movies: [
        {
          name: "Amphibia",
          path: "amphibia",
          profile: "profile3",
          src: ["amphibia1", "amphibia2"],
          rating: 5,
        },
        {
          name: "spongebob",
          path: "spongbob",
          profile: "profile5",
          src: ["sp1", "sp2"],
          rating: 5,
        },
        {
          name: "we bare beare",
          path: "wbb",
          profile: "profile6",
          src: ["wb1", "wb2", "wb3"],
          rating: 4,
        },
      ],
    };
  },
};
</script>
