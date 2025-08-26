<template>
  <v-main>
    <div class="flex flex-col gap-4">
      <h2 class="text-center">🌸 Education 🌸</h2>

      <div class="flex w-full justify-around">
        <div class="flex flex-col">
          <v-timeline dense class="h-full w-fit">
            <v-timeline-item v-for="(item, index) in education" :key="index">
              <template v-slot:icon>
                <v-avatar size="62">
                  <img :src="require(`@/assets/profile/${item.profile}.jpg`)" />
                </v-avatar>
              </template>
              <h3>{{ item.year }}</h3>
              <h4>{{ item.name }}</h4>
              <div>{{ item.des }}</div>
            </v-timeline-item>
          </v-timeline>
        </div>
        <div class="flex flex-col">
          <v-img
            src="../assets/anne.png"
            class="size-[350px] bg-red-200 rounded-xl drop-shadow-lg"
          ></v-img>
        </div>
      </div>
    </div>
  </v-main>
</template>

<script>
export default {
  data() {
    return {
      education: [
        {
          year: "2564-2568",
          name: "College of Computing Khon Kaen University",
          des: "Bachelor student in Computer Science",
          profile: "profile1",
        },
        {
          year: "2558-2564",
          name: "Secondary school",
          des: "Sciences and Mathematics Program",
          profile: "profile8",
        },
        {
          year: "2564-2568",
          name: "Primary school",
          des: "Lorem Ipsum is simply dummy text",
          profile: "profile7",
        },
      ],
    };
  },
};
</script>

<style></style>
