<template>
  <w-container noGutter :tile="tile" :title="title" class="">
    <template v-slot:header>
      <v-chip outlined label color="secondary" class="">{{
        transactions && transactions.length
      }}</v-chip>
    </template>
    <v-row
      v-if="transactions && transactions.length"
      justify="center"
      class="ma-0"
    >
      <v-col
        cols="12"
        class="cursor-pointer"
        v-for="(item, i) in transactions"
        :key="i"
        @click="viewTransaction(item)"
      >
        <div class="d-flex align-center">
          <div class="d-flex flex-column">
            <span
              class="text-subtitle-2 text--truncate text-sm-subtitle-1 font-weight-medium secondary--text"
              >{{ item.title }}</span
            >
            <span class="text-caption"> {{ item.date }}</span>
          </div>
          <v-spacer></v-spacer>
          <div class="d-flex flex-column align-end">
            <span
              :class="`${getStatusColor(item.status)}--text`"
              class="text-caption text-uppercase font-weight-bold"
              >{{ item.status }}</span
            >
            <span
              :class="`${getStatusColor(item.type)}--text`"
              class="text-subtitle-1 font-weight-bold"
            >
              {{ item.type == "credit" ? "+" : "" }}
              {{ item.type == "debit" ? "-" : "" }}
              {{ user && user.symbol }}{{ item.amount | currency }}
            </span>
          </div>
        </div>
      </v-col>
    </v-row>
    <v-row v-else justify="center" class="ma-0">
      <v-col cols="12" class="d-flex flex-column align-center">
        <v-icon size="100" color="light">mdi-file</v-icon>
        <div class="text--capitalize light--text text-subtitle-2">
          No {{ category !== "all" ? category : "" }} transaction yet
        </div>
      </v-col>
    </v-row>

    <w-transaction-details
      :transaction="transaction"
      :modal="modal"
      :toggle="toggle"
    />
  </w-container>
</template>

<script>
import { mapGetters } from "vuex";
import wContainer from "./wContainer.vue";
import wTransactionDetails from "./wTransactionDetails.vue";
export default {
  components: { wContainer, wTransactionDetails },

  filters: {
    currency(val) {
      if (val) {
        val = parseFloat(val);
        return val.toLocaleString();
      } else {
        return "0.00";
      }
    },
  },

  props: {
    type: {
      type: String,
      default: "all",
    },
    category: {
      type: String,
      default: "all",
    },
    title: {
      type: String,
      default: "Transactions",
    },
    tile: {
      type: Boolean,
      default: false,
    },
  },

  data: () => ({
    modal: false,
    transaction: {},
  }),
  computed: {
    ...mapGetters({
      user: "authentication/getUser",
      state: "controller/getState",
    }),
    transactions() {
      let arr = [];
      const obj = {
        deposit: this.state("deposits"),
        withdraw: this.state("withdraws"),
        transfer: this.state("transfers"),
        loan: this.state("loans"),
      };

      if (this.category == "all") {
        arr = [...obj.deposit, ...obj.withdraw, ...obj.transfer, ...obj.loan];
      } else {
        arr = [...obj[this.category]];
      }

      arr = arr.sort((a, b) => new Date(b.date) - new Date(a.date));
      console.log("Transactions", arr);
      return arr;
    },
  },

  methods: {
    getStatusColor(status) {
      const obj = {
        pending: "warning",
        success: "success",
        fail: "error",
        decline: "error",
        declined: "error",
        approved: "secondary",
        ongoing: "info",
        processing: "info",
        processing: "info",
        completed: "secondary",
        hold: "error",
        credit: "success",
        debit: "error",
        all: "primary",
      };

      return obj[status ? status.toLowerCase() : ""];
    },

    getDate(payload) {
      const date = new Date(payload);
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
      }, ${date.getFullYear()}; ${new Date(payload).toLocaleString("en-US", {
        hour: "numeric",
        minute: "numeric",
        hour12: true,
      })}`;
    },

    viewTransaction(payload) {
      this.transaction = payload;
      console.log(payload);
      this.toggle(true);
    },

    toggle(state) {
      this.modal = state;
    },
  },
};
</script>

<style></style>
