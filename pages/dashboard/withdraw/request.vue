<template>
  <v-container class="withdraw-request-page">
    <div class="page-header mb-6">
      <v-btn fab small color="secondary" icon @click="$router.go(-1)" class="mr-3">
        <v-icon>mdi-arrow-left</v-icon>
      </v-btn>
      <div>
        <h1 class="text-h5 text-sm-h4 font-weight-bold primary--text mb-0">
          {{ showCode ? 'Verify Withdrawal' : 'Request Withdrawal' }}
        </h1>
        <span class="text-body-2 text--secondary">{{ showCode ? 'Enter verification code' : 'Withdraw to your preferred method' }}</span>
      </div>
    </div>

    <DashboardCard v-if="!showCode">
      <div v-if="!showCode" class="balance-chip mb-4">
        <v-chip label color="primary" text-color="white">
          Balance: {{ user && user.symbol }}{{ (user && user.wallet.balance) | currency }}
        </v-chip>
      </div>

      <v-form ref="form" v-model="valid" lazy-validation @submit.prevent="submit">
        <div v-if="!showCode">
          <v-row class="ma-0">
            <v-col cols="12" class="py-1">
              <v-text-field
                v-model="wAmount"
                filled
                color="secondary"
                :label="`Withdrawal Amount ${user && user.symbol}`"
                :rules="[(v) => !!v || 'Amount required']"
              />
            </v-col>
            <v-col cols="12" class="py-1">
              <v-select
                v-model="method"
                filled
                color="secondary"
                :items="methods"
                label="Select Withdrawal Method"
                :rules="[(v) => !!v || 'Method required']"
              />
            </v-col>

                <!-- /////// . Bank Method //////// -->
                <v-col
                  v-if="method !== '' && method === 'Bank Transfer'"
                  cols="12"
                  class="py-0"
                >
                  <v-text-field
                    v-model="bank"
                    type="text"
                    name="Bank"
                    filled
                    color="secondary"
                    label="Enter Bank"
                    :rules="[(v) => !!v || 'Bank name is required']"
                    class="text-subtitle-1 font-weight-medium"
                  />
                </v-col>
                <v-col
                  v-if="method !== '' && method === 'Bank Transfer'"
                  cols="12"
                  class="py-0"
                >
                  <v-text-field
                    v-model="accName"
                    type="text"
                    name="Bank"
                    filled
                    color="secondary"
                    label="Account Name"
                    :rules="[(v) => !!v || 'Account name is required']"
                    class="text-subtitle-1 font-weight-medium"
                  />
                </v-col>
                <v-col
                  v-if="method !== '' && method === 'Bank Transfer'"
                  cols="12"
                  class="py-0"
                >
                  <v-text-field
                    v-model="accNumber"
                    type="text"
                    name="Bank"
                    filled
                    color="secondary"
                    label="Account Number"
                    :rules="[(v) => !!v || 'Account Number is required']"
                    class="text-subtitle-1 font-weight-medium"
                  />
                </v-col>

                <!-- /////// Paypal Method //////// -->
                <v-col
                  v-if="method !== '' && method === 'Paypal'"
                  cols="12"
                  class="py-0"
                >
                  <v-text-field
                    v-model="paypal"
                    type="email"
                    name="payal"
                    filled
                    color="secondary"
                    label="Enter Email"
                    :rules="[
                      (v) => !!v || 'E-mail is required',
                      (v) => /.+@.+\..+/.test(v) || 'E-mail must be valid',
                    ]"
                    class="text-subtitle-1 font-weight-medium"
                  />
                </v-col>

                <!-- Skrill method -->
                <v-col
                  v-if="method !== '' && method === 'Skrill'"
                  cols="12"
                  class="py-0"
                >
                  <v-text-field
                    v-model="skrill"
                    type="text"
                    name="Skrill"
                    filled
                    color="secondary"
                    label="Enter Address"
                    :rules="[(v) => !!v || 'E-Address is required']"
                    class="text-subtitle-1 font-weight-medium"
                  />
                </v-col>
                <!-- /////// Cash App Tag Method //////// -->
                <v-col
                  v-if="method !== '' && method === 'Cash App Tag'"
                  cols="12"
                  class="py-0"
                >
                  <v-text-field
                    v-model="tag"
                    type="text"
                    name="tag"
                    filled
                    color="secondary"
                    label="Enter Tag"
                    :rules="[(v) => !!v || 'Tag is required']"
                    class="text-subtitle-1 font-weight-medium"
                  />
                </v-col>

                <v-col
                  v-if="
                    method !== '' &&
                    method !== 'Cash App Tag' &&
                    method !== 'Bank Transfer' &&
                    method !== 'Paypal' &&
                    method !== 'Skrill'
                  "
                  cols="12"
                  class="py-0"
                >
                  <v-text-field
                    v-model="wallet"
                    type="text"
                    :name="method"
                    filled
                    color="secondary"
                    :label="`${method} address`"
                    :rules="[(v) => !!v || `${method} address is required`]"
                    class="text-subtitle-1 font-weight-medium"
                  />
                </v-col>

                <v-col
                  v-if="
                    method !== '' &&
                    method !== 'Cash App Tag' &&
                    method !== 'Bank Transfer' &&
                    method !== 'Paypal' &&
                    method !== 'Skrill'
                  "
                  cols="12"
                  class="py-0"
                >
                  <v-text-field
                    v-model="Nwallet"
                    type="text"
                    :name="method"
                    filled
                    color="secondary"
                    :label="`${method} Network`"
                    :rules="[(v) => !!v || `${method} Network is required`]"
                    class="text-subtitle-1 font-weight-medium"
                  />
                </v-col>

                <v-col v-if="method" cols="12" class="">
                  <v-btn
                    x-large
                    depressed
                    type="submit"
                    :loading="loading.withdraw"
                    block
                    color="secondary --text"
                    class="text-subtitle-1 rounded-lg font-weight-medium"
                    >Continue</v-btn
                  >
                </v-col>
              </v-row>
              </div>

              <v-row v-else justify="center" class="ma-0">
                <v-col cols="12" class="text-subtitle-1 primary--text">
                  Contact support
                  <v-btn
                    color="secondary"
                    text
                    href="mailto:support@finallex.online"
                    class="px-0 text-lowercase"
                  >
                    support@finallex.online
                  </v-btn>
                  to get your <strong>I.M.S Code, charges may apply</strong>
                </v-col>
                <v-col cols="12" class="py-0">
                  <v-text-field
                    v-model="imscode"
                    type="text"
                    name="imscode"
                    filled
                    large
                    color="secondary"
                    label="Enter Code"
                    :rules="[(v) => !!v || 'I.M.S Code is required']"
                    class="text-subtitle-1 font-weight-medium"
                  />
                </v-col>

                <v-col v-if="method" cols="12" class="">
                  <v-btn
                    large
                    depressed
                    @click="checkIMSCode"
                    :loading="loading.withdraw"
                    block
                    color="secondary "
                    class="text-subtitle-1 rounded-lg font-weight-medium"
                    >Proceed</v-btn
                  >
                </v-col>
              </v-row>
            </v-form>
       
   </DashboardCard>
  </v-container>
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
    showCode: false,
    Nwallet: "",

    selectedWallet: "Deposit",
    method: "",
    methods: [
      "Bitcoin",
      "Ethereum",
      "Perfect Money",
      "Litecoin",
      "Skrill",
      "Payeer",
      "Paypal",
      "Bank Transfer",
      "Cash App Tag",
    ],
    amount: "",
    wallet: "",
    Bank: "",
    accName: "",
    accNumber: "",
    paypal: "",
    tag: "",

    imscode: "",

    payload: null,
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
          block: false,
          cancel: false,
          dateCreated: "",
        },
      ];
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
      initAlert: "controller/initAlert",
      withdrawFN: "controller/withdrawFN",
    }),
    async submit() {
      this.$refs.form.validate();
      if (this.$refs.form.validate()) {
        const amount = parseFloat(this.wAmount.split(",").join(""));
        if (this.checkAmount(amount)) {
          let payload = {
            amount,
            paypal: this.paypal,
            tag: this.tag,
            wallet: this.wallet,
            Nwallet: this.Nwallet,
            bank: this.bank,
            accName: this.accName,
            accNumber: this.accNumber,
            method: this.method,
            date: this.getDate("current"),
            title: `Online withdrawal`,
            description: `Withdrawal of ${this.user && this.user.symbol}${
              this.wAmount
            }`,
            category: "withdraw",
            type: "debit",
            status: "Pending",
            id: "",
            user: this.user,
            userID: this.user.userID,
            code: 1,
          };

          console.log(payload);
          this.payload = payload;
          this.showCode = true;
        }
      }
    },

    async checkIMSCode() {
      await this.$store.dispatch("admin/initImscodes");

      if (this.imscode.trim() !== "") {
        const imscodes = this.state("imscodes");
        // console.log(imscodes);
        const verify = imscodes.find(
          (el) => parseInt(el.code) === parseInt(this.imscode)
        );

        console.log(verify);
        if (verify) {
          if (verify.used) {
            this.initAlert({
              is: true,
              persistence: true,
              type: "error",
              message:
                "This I.M.S Code has been used already, Please contact support",
            });
          } else {
            this.showForm = true;

            console.log(this.payload);
            this.withdrawFN({
              payload: this.payload,
              code: verify,
            });
            this.imscode = "";
            return true;
          }
        } else {
          this.initAlert({
            is: true,
            persistence: true,
            type: "error",
            message: "This I.M.S Code is not valid, Please contact support",
          });
        }
      } else {
        this.initAlert({
          is: true,
          persistence: true,
          type: "error",
          message: "Fields cannot be blank",
        });
      }
    },

    checkAmount(amount) {
      console.log(amount);
      const balance = this.user && this.user.wallet.balance;
      if (balance >= amount) {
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
