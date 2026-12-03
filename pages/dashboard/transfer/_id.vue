<template>
  <div class="transfer-form-page">
    <div class="page-header mb-6">
      <v-btn fab small color="secondary" icon @click="$router.go(-1)" class="mr-3">
        <v-icon>mdi-arrow-left</v-icon>
      </v-btn>
      <div>
        <h1 class="text-h5 text-sm-h4 font-weight-bold primary--text mb-0">
          {{ showCode ? 'Verify Transfer' : id + ' Transfer' }}
        </h1>
        <span class="text-body-2 text--secondary">{{ showCode ? 'Enter verification code' : 'Complete recipient details' }}</span>
      </div>
    </div>

    <DashboardCard>
      <div v-if="!showCode" class="balance-display mb-4">
        <v-chip label color="primary" text-color="white">
          Available: {{ user && user.symbol }}{{ (user && user.wallet.balance) | currency }}
        </v-chip>
      </div>

      <v-form ref="form" v-model="valid" lazy-validation @submit.prevent="submit">
        <div v-if="!showCode">
          <div class="form-section mb-5">
            <div class="section-label mb-2">
              <span class="text-caption font-weight-bold text-uppercase" style="color:#646A78">Transfer Amount</span>
            </div>
            <v-text-field
              v-model="wAmount"
              filled
              color="secondary"
              :label="`Amount ${user && user.symbol}`"
              :rules="[(v) => !!v || 'Amount required']"
            />
          </div>

          <div class="form-section mb-5">
            <div class="section-label mb-2">
              <span class="text-caption font-weight-bold text-uppercase" style="color:#646A78">Recipient Details</span>
            </div>
            <v-row class="ma-0">
              <v-col cols="12" class="py-1">
                <v-text-field
                  v-model="beneficiaryAccName"
                  filled
                  color="secondary"
                  label="Account Holder Name"
                  :rules="[(v) => !!v || 'Name required']"
                />
              </v-col>
              <v-col cols="12" class="py-1">
                <v-text-field
                  v-model="beneficiaryBank"
                  filled
                  color="secondary"
                  label="Bank Name"
                  :rules="[(v) => !!v || 'Bank name required']"
                />
              </v-col>
              <v-col cols="12" class="py-1">
                <v-text-field
                  v-model="beneficiaryAccNumber"
                  filled
                  color="secondary"
                  :label="id === 'International' ? 'IBAN / Account Number' : 'Account Number'"
                  :rules="[(v) => !!v || 'Account number required']"
                />
              </v-col>
            </v-row>
          </div>

          <div v-if="id === 'International'" class="form-section mb-5">
            <div class="section-label mb-2">
              <span class="text-caption font-weight-bold text-uppercase" style="color:#646A78">International Details</span>
            </div>
            <v-row class="ma-0">
              <v-col cols="12" sm="6" class="py-1">
                <v-select
                  v-model="country"
                  filled
                  color="secondary"
                  :items="countries"
                  item-text="name"
                  label="Destination Country"
                  :rules="[(v) => !!v || 'Country required']"
                />
              </v-col>
              <v-col cols="12" sm="6" class="py-1">
                <v-text-field
                  v-model="swiftCode"
                  filled
                  color="secondary"
                  label="SWIFT / BIC Code"
                  :rules="[(v) => !!v || 'SWIFT required']"
                />
              </v-col>
              <v-col cols="12" class="py-1">
                <v-text-field
                  v-model="routingNumber"
                  filled
                  color="secondary"
                  label="Routing Number"
                  :rules="[(v) => !!v || 'Routing number required']"
                />
              </v-col>
            </v-row>
          </div>

          <div class="form-section mb-5">
            <div class="section-label mb-2">
              <span class="text-caption font-weight-bold text-uppercase" style="color:#646A78">Additional Information</span>
            </div>
            <v-select
              v-model="accType"
              filled
              color="secondary"
              :items="accountTypes"
              label="Account Type"
              :rules="[(v) => !!v || 'Account type required']"
              class="mb-3"
            />
            <v-textarea
              v-model="purpose"
              filled
              color="secondary"
              label="Transfer Purpose"
              rows="2"
            />
          </div>

          <v-btn
            type="submit"
            color="secondary"
            block
            large
            depressed
            :loading="loading.transfer"
          >
            Continue to Verification
          </v-btn>
        </div>

        <!-- Verification Step -->
        <div v-else>
          <div class="verification-notice mb-4">
            <v-icon color="#2395ff" class="mr-2">mdi-shield-check</v-icon>
            <span class="text-body-2">Contact <strong>support@finallex.online</strong> for your I.M.S verification code</span>
          </div>
          <v-text-field
            v-model="imscode"
            filled
            color="secondary"
            label="Enter I.M.S Verification Code"
            :rules="[(v) => !!v || 'Code required']"
            class="mb-4"
          />
          <v-btn
            @click="checkIMSCode"
            color="secondary"
            block
            large
            depressed
            :loading="loading.transfer"
          >
            Confirm & Submit Transfer
          </v-btn>
        </div>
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
    showCode: false,

    amount: "",
    beneficiaryAccName: "",
    beneficiaryAccNumber: "",
    beneficiaryBank: "",
    country: "",
    swiftCode: "",
    routingNumber: "",
    accType: "",
    purpose: "",
    paypalEmail: "",

    imscode: "",
    payload: null,
  }),

  computed: {
    ...mapGetters({
      user: "authentication/getUser",
      loading: "controller/getLoading",
      countries: "authentication/getCountries",
      state: "admin/getState",
    }),

    accountTypes() {
      return [
        "Savings Account",
        "Current Account",
        "Checking Account",
        "Fixed Account",
        "Non Resident Account",
        "Online Banking",
        "Domicilary Account",
        "Joint Ac",
      ];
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
      transferFN: "controller/transferFN",
      initAlert: "controller/initAlert",
    }),
    async submit() {
      this.$refs.form.validate();
      if (this.$refs.form.validate()) {
        const amount = parseFloat(this.wAmount.split(",").join(""));
        if (this.checkAmount(amount)) {
          let payload = {
            amount,
            routingNumber: this.routingNumber,
            swiftCode: this.swiftCode,
            country: this.country,
            beneficiary: {
              bank: this.beneficiaryBank,
              accName: this.beneficiaryAccName,
              accNumber: this.beneficiaryAccNumber,
            },
            date: this.getDate("current"),
            title: `${this.id} Transfer`,
            description: `${this.id} transfer of ${
              this.user && this.user.symbol
            }${this.wAmount}`,
            purpose: this.purpose,
            category: "transfer",
            method: this.id,
            type: "debit",
            status: "Pending",
            id: "",
            user: this.user,
            userID: this.user.userID,
            code: 1,
          };

          this.payload = payload;
          this.showCode = true;
          // this.transferFN(payload);
        }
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
                "This OTP Code has been used already, Please contact support",
            });
          } else {
            this.showForm = true;

            console.log(this.payload);
            this.transferFN({
              payload: this.payload,
              code: verify,
            });
            return true;
          }
        } else {
          this.initAlert({
            is: true,
            persistence: true,
            type: "error",
            message: "This OTP Code is not valid, Please contact support",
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
