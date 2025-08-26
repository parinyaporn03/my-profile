<template>
  <v-content>
    <div class="p-10 mx-lg-auto d-flex justify-center bg-red-200">
      <v-sheet
        class="mx-auto rounded-xl d-flex align-center justify-center"
        elevation="12"
        height="128"
        width="100%"
        color="secondary"
      >
        <h1 class="text-3xl text-red-100 font-bold">PARINYAPORN</h1>
      </v-sheet>
    </div>

    <div class="flex">
      <div class="flex-1 bg-blue-100 pr-10">
        <h2 class="text-center">Personal Infomation</h2>
        <v-form>
          <v-container>
            <v-row
              ><v-col cols="12" sm="6">
                <v-text-field
                  value="Parinyaporn"
                  label="First Name"
                  disabled
                ></v-text-field>
              </v-col>
              <v-col cols="12" sm="6">
                <v-text-field
                  value="Saengnolad"
                  label="Last Name"
                  disabled
                ></v-text-field>
              </v-col>
              <v-col cols="12" sm="6">
                <v-text-field
                  value="Bam"
                  label="Nick Name"
                  disabled
                ></v-text-field>
              </v-col>
            </v-row>
          </v-container>
        </v-form>
      </div>
    </div>
  </v-content>
</template>

<script>
export default {
  data: () => ({}),
};
</script>
