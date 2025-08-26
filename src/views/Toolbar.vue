<template>
  <div class="flex flex-col justify-start gap-8 p-12 h-screen font-Delius">
    <div class="flex !flex-none">
      <v-img class="flex-1 rounded-xl" height="164" src="../assets/499.jpg" />
    </div>

    <div class="flex flex-1 gap-8 overflow-hidden">
      <div class="flex flex-col !flex-none w-[30%] gap-4">
        <!-- card -->
        <div
          class="drop-shadow-lg flex flex-col !flex-none bg-gradient-to-b from-[#FFB6A5] to-red-100 rounded-xl p-4 gap-4"
        >
          <div class="flex items-center !flex-none gap-4">
            <v-avatar size="72">
              <img src="../assets/profile/profile1.jpg" alt="John" />
            </v-avatar>
            <div class="flex flex-col !flex-none">
              <h2>Parinyaporn Saengnolad</h2>
              <div>Personal Information</div>
            </div>
          </div>

          <div class="rounded-full bg-white text-center">
            Nice to meet you :)
          </div>
        </div>

        <div class="flex flex-col !flex-none">
          <div
            class="flex !flex-none gap-4 hover:bg-[#FFEBEE] cursor-pointer p-4 rounded-xl [&_.v-icon]:hover:text-black"
            v-for="(item, index) in pageList"
            :key="index"
            @click="$router.push(item.link)"
          >
            <div
              class="flex !flex-none justify-center items-center rounded-lg bg-gradient-to-r from-red-300 to-pink-100 h-full aspect-square"
            >
              <v-icon large>{{ item.icon }}</v-icon>
            </div>
            <div class="w-full">
              <div class="flex !flex-none justify-between items-center">
                <h4>{{ item.name }}</h4>
              </div>
              <div>lorem Ipsum is simply dummy text</div>
              <!-- <div class="w-full h-px bg-black"></div> -->
            </div>
            <div
              class="font-bold text-xl flex flex-col !flex-none justify-center h-full"
            >
              >
            </div>
          </div>
        </div>
      </div>
      <div class="w-[1.5px] rounded-full h-full bg-slate-300"></div>
      <!-- content -->

      <div
        class="flex flex-col !flex-1 overflow-auto bg-gradient-to-b from-[#FFB6A5] to-red-100 rounded-xl p-4"
      >
        <router-view />
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      pageList: [
        { name: "About", link: "/about", icon: "mdi-emoticon-happy" },
        { name: "Education", link: "/education", icon: "mdi-school" },
        { name: "Hobby", link: "/hobby", icon: "mdi-heart" },
      ],
    };
  },
};
</script>

<style>
/* width */
::-webkit-scrollbar {
  width: 5px;
}

/* Track */
::-webkit-scrollbar-track {
  box-shadow: inset 0 0 5px rgb(204, 200, 200);
  border-radius: 10px;
}

/* Handle */
::-webkit-scrollbar-thumb {
  background: rgb(187, 186, 187);
  border-radius: 10px;
}

/* Handle on hover */
::-webkit-scrollbar-thumb:hover {
  background: #e388e9;
}
</style>
