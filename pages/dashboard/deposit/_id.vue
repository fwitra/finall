<template>
  <v-container class="deposit-form-page">
    <div class="page-header mb-6">
      <v-btn
        fab
        small
        color="secondary"
        icon
        @click="$router.go(-1)"
        class="mr-3"
      >
        <v-icon>mdi-arrow-left</v-icon>
      </v-btn>
      <div>
        <h1 class="text-h5 text-sm-h4 font-weight-bold primary--text mb-0">
          Online Deposit
        </h1>
        <span class="text-body-2 text--secondary">Fund via cryptocurrency</span>
      </div>
    </div>

    <DashboardCard v-if="id == 'online'">
      <v-form
        ref="form"
        v-model="valid"
        lazy-validation
        @submit.prevent="submit"
      >
        <v-row justify="center" class="ma-0">
          <v-col cols="12" class="py-0">
            <v-text-field
              v-model="wAmount"
              type="text"
              name="amount"
              filled
              color="secondary"
              :label="`Enter amount ${user && user.symbol}`"
              :rules="[(v) => !!v || 'Amount is required']"
              class="text-subtitle-1 font-weight-medium"
            />
          </v-col>
          <v-col cols="12" class="py-0">
            <v-select
              v-model="wallet"
              filled
              color="secondary"
              :items="wallets"
              item-text="name"
              return-object
              :rules="[(v) => !!v || 'Wallet is required']"
              label="Select crypto wallet"
              class="text-subtitle-1 font-weight-medium"
              required
            />
          </v-col>
          <v-col
            v-if="wallet"
            cols="12"
            class="d-flex flex-column align-center"
          >
            <div class="pa-2 light rounded-lg">
              <v-avatar size="120" class="secondary rounded-lg">
                <v-img :src="wallet && wallet.photoURL" class=""></v-img>
              </v-avatar>
            </div>
            <span class="text-caption primary--text mt-2"
              >Scan for wallet address</span
            >
          </v-col>

          <v-col v-if="wallet" cols="12" class="">
            <v-card rounded="lg" flat color="light">
              <v-card-text class="border-s d-flex align-center">
                <div class="overflow-hidden">
                  <div class="text-caption text-sm-subtitle-2">
                    <span class="text--capitalize">{{ wallet.name }}</span>
                    wallet address
                  </div>
                  <div
                    style="width: 100%"
                    class="primary--text text-subtitle-2 text-sm-subtitle-1 d-block text-truncate"
                  >
                    {{ wallet.address }}
                  </div>
                </div>
                <v-spacer></v-spacer>
                <v-btn @click="copy(wallet.address)" fab icon color="primary">
                  <v-icon size="20">mdi-content-copy</v-icon>
                </v-btn>
              </v-card-text>
            </v-card>
          </v-col>
          <v-col v-if="wallet" cols="12" class="">
            <v-card rounded="lg" flat>
              <v-card-text
                style="border: 1px solid orange"
                class="d-flex align-center"
              >
                <div class="warning--text text-caption text-sm-subtitle-2 pr-2">
                  Send only
                  <span class="text--capitalize">{{ wallet.name }}</span>
                  to this address. Sending any other coins may result in
                  permanent loss
                </div>
                <v-spacer></v-spacer>
                <v-avatar tile size="30">
                  <v-img src="/logo8.svg"></v-img>
                </v-avatar>
              </v-card-text>
            </v-card>
          </v-col>
          <v-col v-if="wallet" cols="12" class="mt-2 text-subtitle-1"
            >Upload proof of payment</v-col
          >
          <v-col v-if="wallet" cols="12" class="py-0">
            <v-file-input
              v-model="photo"
              type="file"
              name="image"
              chips
              filled
              color="secondary"
              large
              class="text-subtitle-2 font-weight-light"
              required
              :rules="[(v) => !!v || 'Proof  is required']"
              label="File Upload"
              prepend-icon=""
              prepend-inner-icon="mdi-file"
            />
          </v-col>

          <v-col v-if="wallet" cols="12" class="">
            <v-btn
              large
              depressed
              type="submit"
              :loading="loading.deposit"
              block
              color="secondary "
              class="text-subtitle-2 rounded-lg font-weight-medium"
              >Continue</v-btn
            >
          </v-col>
        </v-row>
      </v-form>
    </DashboardCard>

    <v-card v-else>
      <v-card-text class="text-subtitle-2 text-sm-h6 light--text text-center">
        For Bank deposit, please contact
        <v-btn
          text
          block
          color="warning"
          class="ma-0 text-lowercase text-subtitle-2 text-sm-h6"
          href="mailto:support@finallex.online"
          >support@finallex.online</v-btn
        >
      </v-card-text>
    </v-card>
  </v-container>
</template>

<script>
import { mapActions, mapGetters } from "vuex";

export default {
  layout: "dashboard",

  data: () => ({
    valid: true,

    amount: "",
    wallet: null,
    photo: null,
  }),

  computed: {
    ...mapGetters({
      user: "authentication/getUser",
      loading: "controller/getLoading",
      state: "admin/getState",
    }),
    wallets() {
      return this.state("wallets");
    },
    id() {
      return this.$route.params.id;
    },

    wAmount: {
      get() {
        let val = parseInt(this.amount);
        val = val.toLocaleString();
        if (val === "NaN") {
          return "";
        } else {
          return `${val}`;
        }
      },
      set(val) {
        // check if the first Character is ₦ and remove it

        // Convert the value to a number
        if (val !== null) {
          val = val.split(",").join("");
          val = parseInt(val);
          this.amount = val;
        }
      },
    },
  },

  methods: {
    ...mapActions({
      depositFN: "controller/depositFN",
      initAlert: "controller/initAlert",
    }),
    async submit() {
      this.$refs.form.validate();
      if (this.$refs.form.validate()) {
        const amount = parseFloat(this.wAmount.split(",").join(""));

        const payload = {
          amount,
          wallet: this.wallet.name,
          photo: this.photo,
          date: this.getDate("current"),
          category: "deposit",
          type: "credit",
          title: `${this.wallet.name} Deposit`,
          description: `Deposit of ${this.user && this.user.symbol}${
            this.wAmount
          }`,
          status: "Pending",
          id: "",
          user: this.user,
          userID: this.user.userID,
        };

        console.log(payload);
        this.depositFN(payload);
      }
    },

    async copy(payload) {
      await navigator.clipboard.writeText(payload);
      // alert('Wallet Address copied to clipboard')
      this.initAlert({
        is: true,
        persistence: true,
        type: "info",
        message: "Wallet address copied to clipboard",
      });
    },
    getDate(get, days) {
      const currentDate = new Date();
      let newDate;

      function addDays(days) {
        const result = new Date(currentDate);
        result.setDate(result.getDate() + days);
        return formatDate(result);
      }

      function formatDate(date) {
        const months = [
          "January",
          "February",
          "March",
          "April",
          "May",
          "June",
          "July",
          "August",
          "September",
          "October",
          "November",
          "December",
        ];
        return `${date.getDate()} ${
          months[date.getMonth()]
        }, ${date.getFullYear()}, ${date.toLocaleString("en-US", {
          hour: "numeric",
          minute: "numeric",
          hour12: true,
        })} `;
      }

      if (get === "add") {
        newDate = addDays(days);
      } else if (get === "current") {
        newDate = formatDate(currentDate);
      }
      return newDate;
    },
  },
};
</script>

<style></style>
