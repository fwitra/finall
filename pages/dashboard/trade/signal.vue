<template>
  <div class="signal-trading-page">
    <div class="page-header mb-6">
      <v-btn fab small color="secondary" icon @click="$router.go(-1)" class="mr-3">
        <v-icon>mdi-arrow-left</v-icon>
      </v-btn>
      <div>
        <h1 class="text-h5 text-sm-h4 font-weight-bold primary--text mb-0">Signal Trading</h1>
        <span class="text-body-2 text--secondary">Execute trades using verified signals</span>
      </div>
    </div>

    <v-row class="ma-0">
      <!-- Chart -->
      <v-col v-if="trade" cols="12" lg="7" class="pa-2">
        <DashboardCard title="Live Chart" padding="pa-2">
          <VueTradingView
            :options="{
              symbol: asset,
              theme: 'dark',
              allow_symbol_change: true,
            }"
          />
        </DashboardCard>
      </v-col>

      <!-- Trading Panel -->
      <v-col cols="12" :lg="trade ? 5 : 12" class="pa-2">
        <w-wallet-card :type="2" />

        <DashboardCard title="Place Trade" class="mt-4">
          <v-progress-linear
            v-if="trade"
            indeterminate
            :color="trade === 'sell' ? 'secondary' : 'error'"
            class="mb-4"
          />

          <v-form ref="form" v-model="valid" lazy-validation @submit.prevent="submit">
            <div class="form-section mb-4">
              <div class="section-label mb-2">
                <span class="text-caption font-weight-bold text-uppercase" style="color:#646A78">Asset & Direction</span>
              </div>
              <v-row class="ma-0">
                <v-col cols="trade ? 10 : 12" class="py-1">
                  <v-select
                    v-model="asset"
                    filled
                    color="secondary"
                    :items="assets"
                    label="Select Trading Pair"
                  />
                </v-col>
                <v-col v-if="trade" cols="2" class="py-1 d-flex align-center justify-center">
                  <v-icon
                    size="28"
                    :color="trade === 'buy' ? 'error' : 'secondary'"
                    class="flashit"
                  >
                    {{ trade === 'buy' ? 'mdi-arrow-up-bold' : 'mdi-arrow-down-bold' }}
                  </v-icon>
                </v-col>
              </v-row>
            </div>

            <div class="form-section mb-4">
              <div class="section-label mb-2">
                <span class="text-caption font-weight-bold text-uppercase" style="color:#646A78">Trade Source</span>
              </div>
              <v-select
                v-model="tradeWallet"
                filled
                color="secondary"
                :items="['Deposit', 'Profit']"
                :label="`Trade from ${tradeWallet}`"
              />
            </div>

            <div class="form-section mb-4">
              <div class="section-label mb-2">
                <span class="text-caption font-weight-bold text-uppercase" style="color:#646A78">Trade Parameters</span>
              </div>
              <v-row class="ma-0">
                <v-col cols="6" class="py-1">
                  <v-text-field
                    v-model="time"
                    readonly
                    filled
                    color="secondary"
                    label="Duration (min)"
                  />
                </v-col>
                <v-col cols="6" class="py-1">
                  <v-text-field
                    v-model="tick"
                    readonly
                    filled
                    color="secondary"
                    label="Tick"
                  />
                </v-col>
                <v-col cols="12" class="py-1">
                  <v-text-field
                    v-model="amount"
                    type="number"
                    filled
                    color="secondary"
                    label="Trade Amount"
                    :rules="[(v) => !!v || 'Amount required']"
                  />
                </v-col>
              </v-row>
            </div>

            <div class="form-section mb-4">
              <div class="section-label mb-2">
                <span class="text-caption font-weight-bold text-uppercase" style="color:#646A78">Signal Verification</span>
              </div>
              <v-text-field
                v-model="scode"
                filled
                color="secondary"
                label="Enter Signal Code (6 digits)"
                @keyup="checkCode"
                :rules="[(v) => !!v || 'Signal code required']"
              />
              <div v-if="getProfit" class="mt-2">
                <span class="text-caption text--secondary">Potential Profit: </span>
                <span class="font-weight-bold success--text">{{ getProfit | currency }}</span>
              </div>
              <div v-if="errorMessage" class="error--text text-caption mt-1">{{ errorMessage }}</div>
            </div>

            <v-row class="ma-0 mt-4">
              <v-col cols="6" class="py-1">
                <v-btn
                  block
                  x-large
                  color="error"
                  depressed
                  @click="initTrade('buy')"
                  class="font-weight-bold"
                >BUY</v-btn>
              </v-col>
              <v-col cols="6" class="py-1">
                <v-btn
                  block
                  x-large
                  color="secondary"
                  depressed
                  @click="initTrade('sell')"
                  class="font-weight-bold"
                >SELL</v-btn>
              </v-col>
            </v-row>
          </v-form>
        </DashboardCard>
      </v-col>
    </v-row>

    <!-- Market Widgets -->
    <div class="mt-6 px-2">
      <span class="text-subtitle-1 font-weight-bold primary--text mb-3 d-block">Market Overview</span>
      <v-row class="ma-0">
        <v-col cols="12" sm="6" class="pa-2">
          <div class="market-widget">
            <div class="livecoinwatch-widget-1" lcw-coin="BTC" lcw-base="USD" lcw-secondary="BTC" lcw-period="d" lcw-color-tx="#ffffff" lcw-color-pr="#58c7c5" lcw-color-bg="#1f2434" lcw-border-w="1"></div>
          </div>
        </v-col>
        <v-col cols="12" sm="6" class="pa-2">
          <div class="market-widget">
            <div class="livecoinwatch-widget-1" lcw-coin="ETH" lcw-base="USD" lcw-secondary="BTC" lcw-period="d" lcw-color-tx="#ffffff" lcw-color-pr="#58c7c5" lcw-color-bg="#1f2434" lcw-border-w="1"></div>
          </div>
        </v-col>
      </v-row>
    </div>
  </div>
</template>

<script>
import VueTradingView from "vue-trading-view";
import { mapGetters, mapActions } from "vuex";
import wWalletCard from "~/components/other/wWalletCard.vue";
export default {
  layout: "dashboard",
  components: { VueTradingView, wWalletCard },

  filters: {
    currency(val) {
      if (val) {
        return val.toLocaleString("en-US", {
          style: "currency",
          code: "US",
          currency: "USD",
        });
      } else {
        return "$0.00";
      }
    },
  },
  data: () => ({
    valid: true,
    asset: "BTCUSD",
    assets: ["BTCUSD", "USDJPY", "EURUSD", "USDJPY", "GBPUSD", "USDCHF"],
    time: 1,
    tick: 3,
    amount: 0,
    scode: "",
    tradeWallet: "Deposit",
    verifiedCode: "",
    selectedCode: null,
    trade: "",
    errorMessage: "",
  }),

  computed: {
    ...mapGetters({ state: "admin/getState", user: "authentication/getUser" }),
    getProfit() {
      return this.selectedCode && this.selectedCode.percentage * this.amount;
    },
  },

  mounted() {
    this.$store.dispatch("admin/initScodes");
  },
  methods: {
    ...mapActions({
      initAlert: "controller/initAlert",
      notificationFN: "admin/notificationFN",
      topBalance: "controller/topBalance",
      deductBalance: "controller/deductBalance",
      updateScode: "controller/updateScode",
    }),

    initTrade(action) {
      this.$refs.form.validate();
      if (this.$refs.form.validate()) {
        if (this.checkAmount(this.amount)) {
          console.log("amount checked");
          if (this.checkCode()) {
            this.trade = action;
            this.completeTrade();
          }
        }
      }
    },
    checkCode() {
      if (this.scode.trim() !== "" && this.scode.length === 6) {
        const scodes = this.state("scodes");
        console.log(scodes, this.scode);
        const verify = scodes.find((el) => el.code === this.scode);
        this.verifiedCode = verify;
        console.log(verify);
        if (verify) {
          if (verify.used) {
            this.initAlert({
              is: true,
              persistence: true,
              type: "error",
              message:
                "This Signal Code has been used already, Please contact support",
            });

            this.errorMessage =
              "This Signal Code has been used already, Please contact support";
          } else {
            this.selectedCode = verify;
            this.errorMessage = null;
            return true;
          }
        } else {
          this.initAlert({
            is: true,
            persistence: true,
            type: "error",
            message: "This Signal Code is not valid, Please contact support",
          });

          this.errorMessage =
            "This Signal Code is not valid, Please contact support";
        }
      } else {
        this.selectedCode = null;
        this.trade = null;
        this.errorMessage = null;
        // this.initAlert({
        //   is: true,
        //   persistence: true,
        //   type: "error",
        //   message: "Fields cannot be blank",
        // });
      }
    },

    checkAmount(amount) {
      amount = parseInt(amount);
      const balance =
        this.user && this.user.wallet[this.tradeWallet.toLocaleLowerCase()];
      if (balance >= amount) {
        return true;
      } else {
        this.initAlert({
          is: true,
          persistence: true,
          type: "error",
          message: "Insufficient funds to perform this transaction",
        });
        console.log("Insufficient funds to perform this transaction");
        return false;
      }
    },

    async completeTrade() {
      await setTimeout(async () => {
        //Mark scode as used
        console.log(this.verifiedCode);
        await this.updateScode(this.verifiedCode);

        // credit or debit wallet base on signal type
        const type = this.verifiedCode.type.toLowerCase();
        if (type === "win") {
          this.topBalance({
            amount: this.getProfit,
            wallet: "profit",
            duser: this.user,
          });
        } else {
          this.deductBalance({
            amount: this.amount,
            wallet: this.tradeWallet.toLocaleLowerCase(),
            duser: this.user,
          });
        }

        //Send notification to user
        await this.notificationFN({
          title: `Trade ${this.scode} completed`,
          message: `Trade amount $${this.amount.toLocaleString()} <br/>
                    Signal Code: ${this.scode} <br/>
                    Trade Pair: ${this.asset} | Trade order ${this.trade} <br/>
                    ${type === "win" ? "Win" : "Lost"} <span class="${
            type === "win"
              ? "secondary--text ml-2 font-weight-bold"
              : "error--text ml-2 font-weight-bold"
          }" >${
            type === "win"
              ? "+$" + this.getProfit.toLocaleString()
              : "-$" + this.getProfit.toLocaleString()
          }</span>`,
          date: this.getDate("current"),
          id: "",
          to: [
            {
              open: false,
              user: this.user,
            },
          ],
        });

        // Stop trade
        this.trade = null;
        this.amount = 0;
      }, 60 * 1000);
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
