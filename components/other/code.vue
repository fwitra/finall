<template>
  <v-container>
    <v-row justify="center">
      <v-col cols="12" md="10" lg="8">
        <v-card flat tile outlined class="py-4 borderlight">
          <v-card-title class="d-flex align-center">
            <v-btn @click="showCode = false" fab icon color="secondary">
              <v-icon>mdi-arrow-left</v-icon>
            </v-btn>
            <span
              class="text-capitalize text-h6 primary--text font-weight-bold"
            >
              Request Online Withdrawal
            </span>
          </v-card-title>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
import { mapGetters } from "vuex";
export default {
  data: () => ({
    title: {
      1: "I.M.S Code",
      2: "International Tranfer Code",
      3: "I.M.F Code",
      4: "Dumurrage Code",
    },
  }),
  computed: {
    ...mapGetters({
      user: "authentication/getUser",
      state: "controller/getState",
    }),
    transaction() {
      const obj = {
        withdraw: this.state("withdraws"),
        transfer: this.state("transfers"),
        loan: this.state("loans"),
      };

      const id = $route.params.id;
      const type = $route.query.type;

      const tran = obj[type].find((el) => el.id == id);
      console.log(tran);

      return tran;
    },
  },
};
</script>

<style></style>
