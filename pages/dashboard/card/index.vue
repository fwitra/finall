<template>
  <div class="card-page">
    <!-- Header -->
    <div class="page-header mb-6">
      <div class="d-flex align-center justify-space-between">
        <div>
          <h1 class="text-h5 text-sm-h4 font-weight-bold primary--text mb-1">Virtual Card</h1>
          <p class="text-body-2 text--secondary mb-0">Manage your digital payment card</p>
        </div>
        <v-btn
          v-if="!card"
          depressed
          color="secondary"
          class="px-6"
          rounded
          @click="$router.push('/dashboard/card/request')"
        >
          <v-icon left>mdi-plus</v-icon>
          Request Card
        </v-btn>
      </div>
    </div>

    <v-row class="ma-0">
      <!-- Virtual Card Display -->
      <v-col v-if="card" cols="12" class="pa-2">
        <div class="virtual-card" :class="{ 'virtual-card--inactive': card && !card.active }">
          <div class="card-gradient"></div>
          
          <div class="card-content">
            <!-- Card Header -->
            <div class="d-flex align-center justify-space-between mb-6">
              <div class="chip-wrapper">
                <v-img :width="42" src="/chip2.png" />
              </div>
              <div>
                <v-img
                  v-if="card && card.type == 'VISA'"
                  :width="58"
                  src="/visa.png"
                />
                <v-img
                  v-if="card && card.type == 'Master Card'"
                  :width="58"
                  src="/master.png"
                />
                <v-img
                  v-if="card && card.type == 'American Express'"
                  :width="42"
                  src="/amex.png"
                />
              </div>
            </div>

            <!-- Card Number -->
            <div class="card-number mb-6">
              <span v-if="!showNumber">
                {{ card && card.number | formatNumber }}
              </span>
              <span v-else>
                {{ card && card.number | separateNumber }}
              </span>
              <v-btn icon small @click="showNumber = !showNumber" class="ml-2">
                <v-icon color="white" size="18">{{ showNumber ? 'mdi-eye-off' : 'mdi-eye' }}</v-icon>
              </v-btn>
            </div>

            <!-- Card Footer -->
            <div class="d-flex align-center justify-space-between">
              <div>
                <div class="card-label">Cardholder</div>
                <div class="card-value text-capitalize">{{ card && card.name }}</div>
              </div>
              <div class="d-flex align-center">
                <div class="mr-4">
                  <div class="card-label">Expires</div>
                  <div class="card-value">{{ card && card.expiryDate }}</div>
                </div>
                <div>
                  <div class="card-label">CVV</div>
                  <div class="card-value">{{ card && card.cvv }}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </v-col>

      <!-- Card Details / Activation -->
      <v-col v-if="card" cols="12" class="pa-2">
        <DashboardCard title="Card Details" class="mx-auto" style="max-width: 520px;">
          <div v-if="!card.active && !showForm" class="text-center py-4">
            <v-icon color="warning" size="48" class="mb-2">mdi-lock</v-icon>
            <p class="mb-4 text--secondary">Your card is pending activation</p>
            <v-btn color="secondary" depressed block @click="showForm = true">
              Activate Card
            </v-btn>
          </div>

          <v-form v-if="showForm" ref="form" @submit.prevent="checkIMSCode">
            <v-text-field
              v-model="code"
              filled
              label="Activation Code"
              placeholder="Enter your 6-digit code"
              :rules="[(v) => !!v || 'Activation code required']"
              class="mb-4"
            />
            <v-btn
              type="submit"
              color="secondary"
              block
              depressed
              :loading="loading.card"
            >
              Activate Card
            </v-btn>
          </v-form>

          <div v-if="card.active" class="card-details-list">
            <div class="detail-row">
              <span class="detail-label">Status</span>
              <v-chip label small color="success" text-color="white">Active</v-chip>
            </div>
            <div class="detail-row">
              <span class="detail-label">Card Limit</span>
              <span class="detail-value error--text">
                {{ user && user.symbol }}{{ user && user.limits && user.limits.card | currency }}
              </span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Card Type</span>
              <span class="detail-value">{{ card.type }}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Card Number</span>
              <span class="detail-value">{{ card.number | separateNumber }}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Expiry</span>
              <span class="detail-value">{{ card.expiryDate }}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">CVV</span>
              <span class="detail-value">{{ card.cvv }}</span>
            </div>
          </div>
        </DashboardCard>
      </v-col>

      <!-- No Card State -->
      <v-col v-if="!card" cols="12" class="pa-2">
        <div class="empty-card-state">
          <v-icon size="80" color="#e0e0e0">mdi-credit-card-off</v-icon>
          <h3 class="mt-4 mb-2">No Active Card</h3>
          <p class="text--secondary mb-4">Request a virtual card to start spending instantly</p>
          <v-btn color="secondary" depressed @click="$router.push('/dashboard/card/request')">
            Request New Card
          </v-btn>
        </div>
      </v-col>
    </v-row>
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
    formatNumber(val) {
      if (val) {
        const firstDigits = val.slice(0, -6); // get last 4 digits
        const maskedDigits = val.slice(-6).replace(/./g, "*"); // mask all digits except last 4
        const maskedNum = firstDigits + maskedDigits; // concatenate masked and unmasked digits
        const formattedNum = maskedNum.match(/.{1,4}/g).join(" "); // separate into groups of 4 digits
        return formattedNum;
      }
    },
    separateNumber(val) {
      if (val) {
        return val.match(/.{1,4}/g).join(" ");
      }
    },
  },

  data: () => ({
    showNumber: false,
    showForm: false,
    code: "",
  }),
  computed: {
    ...mapGetters({
      user: "authentication/getUser",
      loading: "controller/getLoading",
      state: "controller/getState",
      adminState: "admin/getState",
    }),

    card() {
      const arr = this.state("cards");
      return arr && arr[0];
    },
  },

  methods: {
    ...mapActions({
      initAlert: "controller/initAlert",
      activateCard: "controller/activateCard",
    }),
    async checkIMSCode() {
      await this.$store.dispatch("admin/initImscodes");

      if (this.code.trim() !== "") {
        const imscodes = this.adminState("imscodes");
        // console.log(imscodes);
        const verify = imscodes.find(
          (el) => parseInt(el.code) === parseInt(this.code)
        );

        console.log(verify);
        if (verify) {
          if (verify.used) {
            this.initAlert({
              is: true,
              persistence: true,
              type: "error",
              message:
                "This Activation Code has been used already, Please contact support",
            });
          } else {
            const payload = {
              card: this.card,
              code: verify,
            };
            this.activateCard(payload);
          }
        } else {
          this.initAlert({
            is: true,
            persistence: true,
            type: "error",
            message:
              "This Activation Code is not valid, Please contact support",
          });
        }
      } else {
        this.initAlert({
          is: true,
          persistence: true,
          type: "error",
          message: "Activation code is required",
        });
      }
    },
  },
};
</script>

<style></style>
