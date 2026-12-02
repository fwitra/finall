<template>
  <v-container>
    <v-row justify="center" class="ma-0">
      <v-col cols="12" md="10" lg="8">
        <v-card dark flat rounded="xl" color="gradient pa-0 pb-4">
          <v-card-text class="light--text pa-0">
            <v-form
              ref="form"
              v-model="valid"
              lazy-validation
              @submit.prevent="submit"
            >
              <v-row justify="center" class="ma-0">
                <v-col cols="12" class="d-flex align-center">
                  <v-btn @click="$router.go(-1)" fab icon color="secondary">
                    <v-icon>mdi-close</v-icon>
                  </v-btn>

                  <span
                    class="text-subtitle-1 white--text text-sm-h6 font-weight-bold text--capitalize"
                  >
                    {{ user && user.name }}</span
                  >
                  <v-spacer></v-spacer>
                  <v-btn
                    small
                    fab
                    depressed
                    @click="sendNotification = !sendNotification"
                    :color="
                      !sendNotification
                        ? 'dark dark--text text--lighten-5'
                        : 'secondary'
                    "
                  >
                    <v-icon size="20">mdi-bell-off</v-icon>
                  </v-btn>
                </v-col>
                <v-col v-if="user && user.block" cols="12" class="px-0">
                  <v-alert dense type="error" class="mt-n2" tile>
                    This account is blocked
                  </v-alert>
                </v-col>
                <v-col cols="12">
                  <v-card flat class="gradient">
                    <v-card-text
                      class="d-flex justify-between align-center pa-4 text-subtitle-1 text-sm-h6"
                    >
                      <div class="d-flex align-center">
                        Balance
                        <span class="ml-2 tertiary--text"
                          >{{ user && user.symbol
                          }}{{ user && user.wallet.balance | currency }}</span
                        >
                      </div>
                      <v-spacer></v-spacer>
                      <div class="d-flex align-center">
                        Book Balance
                        <span class="ml-2 tertiary--text"
                          >{{ user && user.symbol
                          }}{{ user && user.wallet.book | currency }}</span
                        >
                      </div>
                    </v-card-text>
                  </v-card>
                </v-col>

                <v-col cols="6" class="">
                  <v-btn
                    depressed
                    large
                    @click="type = 'credit'"
                    :color="
                      type == 'credit' ? 'success' : 'primary light--text'
                    "
                    block
                    class="text-subtitle-2"
                    >Credit</v-btn
                  >
                </v-col>
                <v-col cols="6" class="">
                  <v-btn
                    depressed
                    large
                    @click="type = 'debit'"
                    :color="type == 'debit' ? 'error' : 'primary light--text'"
                    block
                    class="text-subtitle-2"
                    >Debit</v-btn
                  >
                </v-col>
                <v-col cols="12" class="py-0">
                  <v-select
                    :disabled="user && user.block"
                    v-model="from"
                    :items="['Aureavan Bank', 'Other Bank']"
                    type="number"
                    name="type"
                    filled
                    color="secondary"
                    :label="`Credit From`"
                    class="text-subtitle-2 font-weight-light rounded-md"
                  />
                </v-col>
                <v-col
                  v-if="from == 'Other Bank'"
                  cols="12"
                  md="6"
                  class="py-0"
                >
                  <v-text-field
                    v-model="sendersBank"
                    :disabled="user && user.block"
                    type="text"
                    name="Bank"
                    filled
                    color="secondary"
                    label="Senders Bank"
                    class="text-subtitle-2 font-weight-light rounded-md"
                  />
                </v-col>
                <v-col
                  v-if="from == 'Other Bank'"
                  cols="12"
                  md="6"
                  class="py-0"
                >
                  <v-text-field
                    v-model="sendersName"
                    :disabled="user && user.block"
                    type="text"
                    name="name"
                    filled
                    color="secondary"
                    label="Senders Name"
                    class="text-subtitle-2 font-weight-light rounded-md"
                  />
                </v-col>
                <v-col cols="12" md="6" class="py-0">
                  <v-text-field
                    v-model="displayBalance"
                    :disabled="user && user.block"
                    type="text"
                    name="Balance"
                    filled
                    :color="type == 'credit' ? 'success' : 'error'"
                    :label="`Balance ${user && user.symbol}`"
                    class="text-subtitle-2 font-weight-light rounded-md"
                  />
                </v-col>

                <v-col cols="12" md="6" class="py-0">
                  <v-text-field
                    v-model="displayBook"
                    :disabled="user && user.block"
                    type="text"
                    name="book"
                    filled
                    :color="type == 'credit' ? 'success' : 'error'"
                    :label="`Book ${user && user.symbol}`"
                    class="text-subtitle-2 font-weight-light rounded-md"
                  />
                </v-col>
                <v-col cols="12" class="d-flex tertiary--text text-subtitle-2">
                  Other Settings
                  <v-spacer />
                  <v-btn
                    text
                    icon
                    :color="`${other ? 'secondary' : ''}`"
                    @click="other = !other"
                  >
                    <v-icon small>
                      {{ other ? "mdi-arrow-down" : "mdi-arrow-up" }}
                    </v-icon>
                  </v-btn>
                </v-col>
                <!-- <v-col v-if="other" cols="12" md="6" class="py-0 mb-n1">
                  <v-text-field
                    v-model="displayLimitW"
                    :disabled="user && user.block"
                    type="text"
                    name="Withdraw limit"
                    filled
                    color="secondary"
                    :label="`Limit ${user && user.symbol}`"
                    class="text-subtitle-2 font-weight-light rounded-md"
                  />
                </v-col> -->
                <!-- <v-col v-if="other" cols="12" md="6" class="py-0 mb-n1">
                  <v-text-field
                    v-model="displayLimitT"
                    :disabled="user && user.block"
                    type="text"
                    name="limit"
                    filled
                    color="secondary"
                    :label="`Transfer Limit ${user && user.symbol}`"
                    class="text-subtitle-2 font-weight-light rounded-md"
                  />
                </v-col> -->

                <v-col v-if="other" cols="12" md="6" class="py-0 mb-n1">
                  <v-select
                    :disabled="user && user.block"
                    v-model="displayType"
                    :items="[
                      'Checking Account',
                      'Savings Account',
                      'Fixed Deposit',
                      'Premium Aureavan Account',
                    ]"
                    type="number"
                    name="type"
                    filled
                    color="secondary"
                    :label="`Account Type`"
                    class="text-subtitle-2 font-weight-light rounded-md"
                  />
                </v-col>

                <v-col cols="12" class="d-flex tertiary--text text-subtitle-2">
                  Advance Settings
                  <v-spacer />
                  <v-btn
                    text
                    icon
                    :color="`${advance ? 'secondary' : ''}`"
                    @click="advance = !advance"
                  >
                    <v-icon small>
                      {{ advance ? "mdi-arrow-down" : "mdi-arrow-up" }}
                    </v-icon>
                  </v-btn>
                </v-col>

                <v-col
                  v-if="advance"
                  cols="6"
                  class="d-flex align-center justify-space-between"
                >
                  <v-switch
                    v-model="displayStatus"
                    color="secondary"
                    inset
                    label="Account Status"
                    class="py-0 px-sm-4 my-0"
                  />
                </v-col>
                <v-col
                  v-if="advance"
                  cols="6"
                  class="d-flex align-center justify-space-between"
                >
                  <v-switch
                    v-model="displayBlock"
                    color="secondary"
                    inset
                    label="Block User"
                    class="py-0 px-sm-4 my-0"
                  />
                </v-col>
                <!-- <v-col v-if="advance" cols="6" class="py-2">
                  <v-switch
                    v-model="displayDelete"
                    :disabled="user && user.block"
                    color="error"
                    inset
                    label="Delete User"
                    class="py-0 my-0"
                  />
                </v-col> -->

                <v-col cols="12" class="py-2">
                  <v-btn
                    type="submit"
                    depressed
                    block
                    x-large
                    :loading="loading.update"
                    color="secondary "
                    class="text-subtitle-2 text--capitalize rounded-lg font-weight-normal"
                  >
                    Update User
                  </v-btn>
                </v-col>
              </v-row>
            </v-form>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
import { mapGetters, mapActions } from "vuex";

export default {
  layout: "admin",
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
  data: () => ({
    valid: true,
    show: false,
    advance: false,
    other: false,

    from: "Aureavan Bank",
    sendersBank: "",
    sendersName: "",

    type: "credit",
    balance: 0,
    book: 0,
    limitW: 0,
    limitT: 0,

    sendNotification: false,
  }),
  mounted() {
    this.limit = this.user && this.user.limits.transfer;
  },
  computed: {
    ...mapGetters({
      loading: "admin/getLoading",
      getUserByID: "admin/getUserByID",
    }),

    user() {
      const userID = this.$route.params.id;
      return this.getUserByID(userID);
    },

    user2() {
      const userID = this.$route.params.id;
      return this.getUser2ByID(userID);
    },

    displayBalance: {
      get() {
        let val = this.balance;
        val = val.toLocaleString();
        if (val === "NaN") {
          return "";
        } else {
          return val;
        }
      },
      set(val) {
        // Convert the value to a number

        if (val !== null) {
          val = val.split(",").join("");
          val = parseInt(val);
          this.balance = val;
        }
      },
    },
    displayBook: {
      get() {
        let val = this.book;
        val = val.toLocaleString();
        if (val === "NaN") {
          return "";
        } else {
          return val;
        }
      },
      set(val) {
        // Convert the value to a number
        if (val !== null) {
          val = val.split(",").join("");
          val = parseInt(val);
          this.book = val;
        }
      },
    },
    displayLimitW: {
      get() {
        let val = parseInt(this.limitW);
        val = val.toLocaleString();
        if (val === "NaN") {
          return "";
        } else {
          return val;
        }
      },
      set(val) {
        // Convert the value to a number
        if (val !== null) {
          val = val.split(",").join("");
          val = parseInt(val);
          this.limitW = val;
        }
      },
    },
    displayLimitT: {
      get() {
        let val = parseInt(this.limitT);
        val = val.toLocaleString();
        if (val === "NaN") {
          return "";
        } else {
          return val;
        }
      },
      set(val) {
        // Convert the value to a number
        if (val !== null) {
          val = val.split(",").join("");
          val = parseInt(val);
          this.limitT = val;
        }
      },
    },

    displayStatus: {
      get() {
        return this.user && this.user.account.status;
      },
      set(val) {
        this.user.account.status = val;
      },
    },
    displayType: {
      get() {
        return this.user && this.user.account.type;
      },
      set(val) {
        this.user.account.level = val;
      },
    },
    displayBlock: {
      get() {
        return this.user && this.user.block;
      },
      set(val) {
        this.user.block = val;
      },
    },
    displayDelete: {
      get() {
        return this.user && this.user.delete;
      },
      set(val) {
        this.user.delete = val;
      },
    },
  },

  methods: {
    ...mapActions({ updateUser: "admin/updateUser" }),

    submit() {
      this.$refs.form.validate();
      if (this.$refs.form.validate()) {
        console.log(this.user);
        const userID = this.$route.params.id;
        const Bank =
          this.from === "Aureavan Bank" ? "Aureavan Bank" : this.sendersBank;

        let payload = {
          user: this.user,
          type: this.type,
          sendersName: this.sendersName,

          beneficiary: {
            Bank: "Aureavan Bank",
            accName: this.user && this.user.name,
            accNumber: this.user && this.user.account.accNumber,
          },

          sendersBank: Bank,
          status: "Success",
          title: Bank,
          category: this.type == "credit" ? "transfer" : "withdraw",
          description: `${Bank} - ${this.user && this.user.symbol}${
            this.displayBalance
          }`,
          amount: this.balance,
          book: this.book,
          date: this.getDate("current"),
          id: "",
          userID,
        };

        payload.user.limits.withdraw = this.limitW;
        payload.user.limits.transfer = this.limitT;

        console.log(payload);
        this.updateUser(payload);
        // this.checkIfDone()
      }
    },
    getSymbol(payload) {
      const currencies = this.state("currency");
      let symbol;
      currencies &&
        currencies.forEach((el) => {
          if (el.name.toLowerCase() === payload.toLowerCase()) {
            symbol = el.symbol;
          }
        });

      console.log(symbol);
      return symbol;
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
