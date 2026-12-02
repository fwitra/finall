<template>
  <div class="card-request-page">
    <div class="page-header mb-6">
      <v-btn fab small color="secondary" icon @click="$router.go(-1)" class="mr-3">
        <v-icon>mdi-arrow-left</v-icon>
      </v-btn>
      <div>
        <h1 class="text-h5 text-sm-h4 font-weight-bold primary--text mb-0">Request Virtual Card</h1>
        <span class="text-body-2 text--secondary">Instant digital payment card</span>
      </div>
    </div>

    <DashboardCard>
      <div class="mb-4 d-flex align-center justify-space-between flex-wrap">
        <div>
          <span class="text-caption text-uppercase" style="color:#646A78">Card Fee</span>
          <div class="text-h6 font-weight-bold primary--text">{{ user && user.symbol }}{{ cardCost | currency }}</div>
        </div>
        <v-chip label color="primary" text-color="white">
          Balance: {{ user && user.symbol }}{{ (user && user.wallet.balance) | currency }}
        </v-chip>
      </div>

      <v-form ref="form" v-model="valid" lazy-validation @submit.prevent="submit">
        <div class="mb-4">
          <div class="section-label mb-2">
            <span class="text-caption font-weight-bold text-uppercase" style="color:#646A78">Card Type</span>
          </div>
          <v-select
            v-model="cardType"
            filled
            color="secondary"
            :items="['Master Card', 'VISA', 'American Express']"
            label="Select Card Brand"
            :rules="[(v) => !!v || 'Please select a card type']"
          />
        </div>

        <div class="mb-6">
          <div class="section-label mb-2">
            <span class="text-caption font-weight-bold text-uppercase" style="color:#646A78">Purpose</span>
          </div>
          <v-text-field
            v-model="reason"
            filled
            color="secondary"
            label="Why do you need this card?"
            :rules="[(v) => !!v || 'Reason is required']"
          />
        </div>

        <v-btn
          type="submit"
          color="secondary"
          block
          large
          depressed
          :loading="loading.card"
        >
          Request Card
        </v-btn>
      </v-form>
    </DashboardCard>
  </div>
</template>

<script>
import { mapActions, mapGetters } from "vuex";

export default {
  layout: "dashboard",

  filters: {
    currency(val) {
      if (val) {
        return val.toLocaleString();
      } else {
        return "0.00";
      }
    },
  },

  data: () => ({
    valid: true,
    cardCost: 1000,
    cardType: "",
    reason: "",
  }),

  computed: {
    ...mapGetters({
      user: "authentication/getUser",
      loading: "controller/getLoading",
      state: "admin/getState",
    }),

    card() {
      return [
        {
          id: "",
          name: "John Doe",
          number: "",
          type: "",
          cvv: "",
          month: "",
          year: "",
          balance: 5000,

          status: "active",
          pause: false,
          active: false,
          block: false,
          cancel: false,
          dateCreated: "",
        },
      ];
    },
  },

  methods: {
    ...mapActions({
      initAlert: "controller/initAlert",
      cardFN: "controller/cardFN",
    }),
    async submit() {
      this.$refs.form.validate();
      if (this.$refs.form.validate()) {
        if (this.checkAmount()) {
          let payload = {
            name: this.user && this.user.name,
            date: this.getDate("current"),
            status: "Pending",
            type: this.cardType,
            reason: this.reason,
            pause: false,
            block: false,
            cancel: false,
            amount: this.cardCost,
            id: "",
            user: this.user,
            userID: this.user.userID,
          };

          console.log(payload);
          this.cardFN(payload);
        }
      }
    },

    checkAmount() {
      const balance = this.user && this.user.wallet.balance;
      if (balance >= this.cardCost) {
        return true;
      } else {
        this.initAlert({
          is: true,
          persistence: true,
          type: "info",
          message: "Insufficient funds to perform this transaction",
        });
        console.log("Insufficient funds to perform this transaction");
        return false;
      }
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
