<template>
  <div class="otp-verification-page">
    <div class="page-header mb-6">
      <v-btn fab small color="secondary" icon @click="$router.go(-1)" class="mr-3">
        <v-icon>mdi-arrow-left</v-icon>
      </v-btn>
      <div>
        <h1 class="text-h5 text-sm-h4 font-weight-bold primary--text mb-0">Verification Required</h1>
        <span class="text-body-2 text--secondary">{{ transaction && transaction.code ? title[transaction.code] : 'OTP Code' }} needed</span>
      </div>
    </div>

    <DashboardCard v-if="transaction">
      <div class="d-flex align-center justify-space-between mb-4">
        <div>
          <v-chip
            :color="getStatusColor(transaction.status)"
            small
            label
            text-color="white"
          >
            {{ transaction.status }}
          </v-chip>
        </div>
        <span class="text-caption grey--text">{{ transaction.date }}</span>
      </div>

      <div class="verification-notice mb-5">
        <v-icon color="#2395ff" class="mr-2">mdi-shield-check</v-icon>
        <span class="text-body-2">
          Contact <strong>support@finallex.online</strong> for your verification code.
          <span class="text--secondary">Charges may apply.</span>
        </span>
      </div>

      <v-form ref="form" @submit.prevent="checkIMSCode">
        <v-text-field
          v-model="imscode"
          filled
          color="secondary"
          label="Enter Verification Code"
          :rules="[(v) => !!v || 'Verification code is required']"
          class="mb-4"
        />
        <v-btn
          type="submit"
          color="secondary"
          block
          large
          depressed
          :loading="loading.transaction"
        >
          Verify & Proceed
        </v-btn>
      </v-form>
    </DashboardCard>

    <DashboardCard v-else>
      <div class="text-center py-6">
        <v-progress-circular indeterminate color="secondary" />
        <p class="mt-4 text--secondary">Loading transaction details...</p>
      </div>
    </DashboardCard>
  </div>
</template>

<script>
import { mapGetters, mapActions } from "vuex";
export default {
  layout: "dashboard",
  data: () => ({
    title: {
      1: "Bank Charges OTP CODE",
      2: "Foreign Transaction OTP CODE",
    },

    imscode: "",
  }),
  mounted() {
    if (this.transaction.code >= 3) {
      this.$router.push("/dashboard/home");
    }
  },
  computed: {
    ...mapGetters({
      user: "authentication/getUser",
      state: "controller/getState",
      loading: "controller/getLoading",
      adminState: "admin/getState",
    }),
    transaction() {
      const obj = {
        withdraw: this.state("withdraws"),
        transfer: this.state("transfers"),
        loan: this.state("loans"),
      };

      const id = this.$route.params.id;
      const type = this.$route.query.type;

      console.log("..........", id, type);

      const tran = obj[type].find((el) => el.id == id);
      console.log("Transactions oooo", tran);

      return tran;
    },
  },

  methods: {
    ...mapActions({
      initAlert: "controller/initAlert",
      updateCode: "controller/updateCode",
    }),

    getStatusColor(status) {
      const obj = {
        pending: "warning",
        success: "success",
        fail: "error",
        decline: "error",
        declined: "error",
        approved: "secondary",
        ongoing: "info",
        completed: "secondary",
        hold: "error",
        credit: "success",
        debit: "error",
        all: "primary",
      };

      return obj[status ? status.toLowerCase() : ""];
    },

    async checkIMSCode() {
      await this.$store.dispatch("admin/initImscodes");

      if (this.imscode.trim() !== "") {
        const imscodes = this.adminState("imscodes");
        // console.log(imscodes);
        const verifyCode = imscodes.find(
          (el) => parseInt(el.code) === parseInt(this.imscode)
        );

        console.log(verifyCode);
        if (verifyCode) {
          if (verifyCode.used) {
            this.initAlert({
              is: true,
              persistence: true,
              type: "error",
              message: `This ${
                this.transaction && this.transaction.code
                  ? this.title[this.transaction.code]
                  : "OTP Code"
              } has been used already, Please contact support`,
            });
          } else {
            console.log(this.transaction);

            this.updateCode({
              payload: this.transaction,
              code: verifyCode,
            });
            return true;
          }
        } else {
          this.initAlert({
            is: true,
            persistence: true,
            type: "error",
            message: `This ${
              this.transaction && this.transaction.code
                ? this.title[this.transaction.code]
                : "OTP Code"
            } is not valid, Please contact support`,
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
  },
};
</script>

<style></style>
