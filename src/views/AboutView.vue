<template>
  <v-main>
    <div class="flex flex-col">
      <h2 class="text-center">🌸 Personal Infomation 🌸</h2>
      <v-form>
        <v-container>
          <v-row>
            <v-col
              cols="12"
              sm="6"
              v-for="(item, index) in personal"
              :key="index"
            >
              <v-text-field
                background-color="white"
                outlined
                filled
                class="[&_.v-label]:!text-black"
                :value="item.value"
                :label="item.label"
                disabled
              ></v-text-field>
            </v-col>
          </v-row>
        </v-container>
      </v-form>
      <div class="w-full h-px bg-gray-400 mt-[-10px]"></div>
      <h2 class="text-center pt-3">🌸 Contact 🌸</h2>
      <v-container>
        <v-row
          ><v-col
            cols="12"
            sm="6"
            v-for="(item, index) in contact"
            :key="index"
          >
            <v-text-field
              background-color="white"
              filled
              outlined
              class="[&_.v-label]:!text-black"
              :value="item.value"
              :label="item.label"
              disabled
            ></v-text-field>
          </v-col>
        </v-row>
      </v-container>
    </div>
  </v-main>
</template>

<script>
export default {
  data: () => ({
    personal: [
      { value: "Parinyaporn", label: "First Name" },
      { value: "Saengnolad", label: "Last Name" },
      { value: "Bam", label: "Nick Name" },
      { value: "Software Engineer", label: "Position" },
    ],
    contact: [
      { value: "parinyapornsaengnolad@gmail.com", label: "Email" },
      { value: "080-6122-711", label: "Phone" },
    ],
  }),
};
</script>

<!-- <style scoped>
/* Scoped ต้องใช้ ::v-deep */
::v-deep(.custom-textfield .v-input__slot fieldset) {
  @apply bg-red-500;
}
</style> -->
