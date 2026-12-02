<template>
  <div class="trade-page">
    <!-- Header -->
    <div class="page-header mb-6">
      <h1 class="text-h5 text-sm-h4 font-weight-bold primary--text mb-1">Trading & Investments</h1>
      <p class="text-body-2 text--secondary">Manage your portfolio and explore investment opportunities</p>
    </div>

    <v-row class="ma-0">
      <!-- Wallet -->
      <v-col cols="12" lg="7" class="pa-2">
        <w-wallet-card />
      </v-col>

      <!-- Trading Actions -->
      <v-col cols="12" lg="5" class="pa-2">
        <DashboardCard title="Trading Options">
          <div class="trading-actions">
            <div
              v-for="btn in buttons"
              :key="btn.title"
              class="trading-action"
              @click="$router.push(btn.to)"
            >
              <div class="trading-icon">
                <v-icon size="24" color="#062455">{{ btn.icon }}</v-icon>
              </div>
              <div class="trading-info">
                <span class="trading-title">{{ btn.title }}</span>
                <span class="trading-desc">Start trading now</span>
              </div>
              <v-icon color="#2395ff">mdi-arrow-right</v-icon>
            </div>
          </div>
        </DashboardCard>
      </v-col>
    </v-row>

    <!-- Investment Plans -->
    <div class="mt-6">
      <div class="d-flex align-center justify-space-between mb-4 px-2">
        <span class="text-subtitle-1 font-weight-bold primary--text">Investment Plans</span>
        <v-btn text small color="secondary" @click="$router.push('/dashboard/trade')">View All</v-btn>
      </div>
      
      <v-row class="ma-0">
        <v-col v-for="(plan, i) in actions" :key="i" cols="6" sm="4" md="3" class="pa-2">
          <div class="investment-plan-card" @click="$router.push(plan.to)">
            <div class="plan-header">
              <span class="plan-name">{{ plan.title }}</span>
              <v-chip small label color="secondary" text-color="white">{{ plan.days }} days</v-chip>
            </div>
            <div class="plan-price">
              {{ user && user.symbol }}{{ plan.price.toLocaleString() }}
            </div>
            <div class="plan-min">Minimum Investment</div>
            <div class="plan-action">
              <span>Invest Now</span>
              <v-icon small>mdi-arrow-right</v-icon>
            </div>
          </div>
      </v-col>
      </v-row>
    </div>

    <!-- My Investments -->
    <v-row class="ma-0 mt-6">
      <v-col cols="12" class="pa-2">
        <w-transaction :type="'investment'" :filter="false" :title="'My Investments'" />
      </v-col>
    </v-row>
  </div>
</template>

<script>
import { mapGetters, mapActions } from "vuex";
// import VueTradingView from "vue-trading-view";
import WWalletCard from "@/components/other/wWalletCard.vue";
import WInvestmentCard from "@/components/other/wInvestmentCard.vue";
import wTransaction from "~/components/other/wTransaction.vue";
export default {
  name: "Dashboard",

  components: { WWalletCard, WInvestmentCard, wTransaction },

  layout: "dashboard",
  filters: {
    currency(val) {
      if (val) {
        return val.toLocaleString("en-US", {
          style: "currency",
          code: "US",
          currency: "USD",
        });
      } else {
      }
    },
  },
  data: () => ({}),

  computed: {
    ...mapGetters({ user: "authentication/getUser" }),

    actions() {
      return [
        {
          title: `Basic`,
          to: "/dashboard/trade/basic",
          price: 1000,
          days: 7,
        },
        {
          title: `Standard`,
          to: "/dashboard/trade/standard",
          price: 3000,
          days: 7,
        },
        {
          title: `Premium`,
          to: "/dashboard/trade/premium",
          price: 5000,
          days: 7,
        },
        {
          title: `Ultimate`,
          to: "/dashboard/trade/ultimate",
          price: 10000,
          days: 7,
        },
      ];
    },
    buttons() {
      return [
        {
          title: "Copy Trading",
          icon: "mdi-trending-up",
          to: "/dashboard/trade/copy",
        },
        {
          title: "Signal Trading",
          icon: "mdi-trending-up",
          to: "/dashboard/trade/signal",
        },
      ];
    },

    wallets() {
      return [
        {
          name: "Balance",
          direction: "up",
          amount:
            "ETH:" +
            (this.user ? this.user.wallet.balance.toLocaleString() : "0.00"),
        },
        {
          name: "Profit",
          direction: "up",
          amount: this.filter(this.user && this.user.wallet.profit),
        },
        {
          name: "Gas",
          direction: "down",
          amount: this.filter(this.user && this.user.wallet.gas),
        },
        {
          name: "Account Level",
          direction: "up",
          amount: "GNFT-" + this.check(this.user && this.user.account.level),
        },
      ];
    },
  },

  methods: {
    check(arg) {
      return arg ? arg : 0;
    },
    filter(arg) {
      return arg
        ? parseFloat(arg).toLocaleString("en-US", {
            style: "currency",
            code: "US",
            currency: "USD",
          })
        : "$0.00";
    },
  },

  head: () => ({
    script: [
      { src: "https://crypto.com/price/static/widget/index.js" },
      { src: "https://files.coinmarketcap.com/static/widget/currency.js" },
    ],
  }),
};
</script>

<style scoped>
.trade-page {
  max-width: 1400px;
  margin: 0 auto;
}

.trading-actions {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.trading-action {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px;
  background: #f8f9fa;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.trading-action:hover {
  background: #f0f4ff;
  transform: translateX(4px);
}

.trading-icon {
  width: 44px;
  height: 44px;
  background: white;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 4px rgba(0,0,0,0.05);
}

.trading-info {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.trading-title {
  font-weight: 600;
  color: #062455;
  font-size: 14px;
}

.trading-desc {
  font-size: 12px;
  color: #646A78;
}

.investment-plan-card {
  background: white;
  border-radius: 16px;
  padding: 18px;
  cursor: pointer;
  transition: all 0.2s ease;
  border: 1px solid #f0f0f0;
  box-shadow: 0 2px 6px rgba(0,0,0,0.04);
}

.investment-plan-card:hover {
  box-shadow: 0 8px 20px rgba(6, 36, 85, 0.12);
  transform: translateY(-2px);
  border-color: #2395ff;
}

.plan-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.plan-name {
  font-weight: 700;
  color: #062455;
  font-size: 15px;
}

.plan-price {
  font-size: 22px;
  font-weight: 800;
  color: #062455;
  font-family: 'DM Sans', sans-serif;
}

.plan-min {
  font-size: 11px;
  color: #646A78;
  margin-top: 2px;
}

.plan-action {
  margin-top: 14px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 12px;
  font-weight: 600;
  color: #2395ff;
}
</style>
