<template>
  <div class="dashboard-home">
    <!-- Welcome Header -->
    <div class="welcome-header mb-6">
      <div class="d-flex flex-column flex-md-row align-start align-md-center justify-space-between">
        <div>
          <h1 class="text-h5 text-sm-h4 font-weight-bold primary--text mb-1">
            Welcome back, {{ userName }}
          </h1>
          <p class="text-body-2 text--secondary mb-0">
            Here's your financial overview for today
          </p>
        </div>
        <div class="mt-3 mt-md-0">
          <v-chip
            label
            color="success"
            text-color="white"
            class="px-4"
          >
            <v-icon small left>mdi-check-circle</v-icon>
            Account Active
          </v-chip>
        </div>
      </div>
    </div>

    <!-- Main Cards Row -->
    <v-row class="ma-0 mb-6">
      <!-- Wallet Card -->
      <v-col cols="12" lg="7" class="pa-2">
        <w-wallet-card />
      </v-col>

      <!-- Profile Card -->
      <v-col cols="12" sm="6" lg="5" class="pa-2">
        <card-profile />
      </v-col>
    </v-row>

    <!-- Summary Stats Row -->
    <!-- <v-row class="ma-0 mb-6">
      <v-col v-for="(stat, index) in summaryStats" :key="index" cols="12" sm="4" class="pa-2">
        <div class="summary-stat-card" :style="{ borderLeft: `4px solid ${stat.color}` }">
          <div class="d-flex align-center justify-space-between">
            <div>
              <div class="stat-label">{{ stat.label }}</div>
              <div class="stat-value">{{ stat.value }}</div>
            </div>
            <div class="stat-icon" :style="{ background: stat.bgColor }">
              <v-icon :color="stat.color" size="22">{{ stat.icon }}</v-icon>
            </div>
          </div>
        </div>
      </v-col>
    </v-row> -->

    <!-- Quick Actions -->
    <v-row class="ma-0 mb-6">
      <v-col cols="12" class="pa-2">
        <div class="quick-actions-header mb-3">
          <span class="text-subtitle-1 font-weight-bold primary--text">Quick Actions</span>
        </div>
        <div class="quick-actions-grid">
          <div
            v-for="action in quickActions"
            :key="action.title"
            class="quick-action-item"
            @click="$router.push(action.to)"
          >
            <div class="quick-action-icon" :style="{ background: action.bgColor }">
              <v-icon :color="action.color" size="24">{{ action.icon }}</v-icon>
            </div>
            <div class="quick-action-text">
              <span class="action-title">{{ action.title }}</span>
              <span class="action-subtitle">{{ action.subtitle }}</span>
            </div>
            <v-icon color="grey" size="18">mdi-chevron-right</v-icon>
          </div>
        </div>
      </v-col>
    </v-row>

    <!-- Recent Transactions -->
    <v-row class="ma-0">
      <v-col cols="12" class="pa-2">
        <w-transaction :filter="false" :title="'Recent Transactions'" />
      </v-col>
    </v-row>
  </div>
</template>

<script>
import { mapGetters, mapActions } from "vuex";
// import VueTradingView from "vue-trading-view";
import WWalletCard from "@/components/other/wWalletCard.vue";
import WContainer from "@/components/other/wContainer.vue";
import WActionsCard from "@/components/other/wActionsCard.vue";
import CardProfile from "@/components/other/cardProfile.vue";
import wTransaction from "~/components/other/wTransaction.vue";

export default {
  name: "Dashboard",

  components: {
    WWalletCard,
    WActionsCard,
    WContainer,
    CardProfile,
    wTransaction,
  },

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
        return "$0.00";
      }
    },
  },
  data: () => ({}),

  computed: {
    ...mapGetters({ user: "authentication/getUser" }),

    userName() {
      return this.user && this.user.name ? this.user.name.split(' ')[0] : 'User';
    },

    summaryStats() {
      const symbol = this.user && this.user.symbol ? this.user.symbol : '$';
      const wallet = this.user && this.user.wallet ? this.user.wallet : { balance: 0, book: 0 };
      const limit = this.user && this.user.limits ? this.user.limits.withdraw : 0;
      
      return [
        {
          label: 'Available Balance',
          value: `${symbol}${wallet.balance.toLocaleString()}`,
          icon: 'mdi-wallet',
          color: '#062455',
          bgColor: 'rgba(6, 36, 85, 0.1)',
        },
        {
          label: 'Book Balance',
          value: `${symbol}${wallet.book.toLocaleString()}`,
          icon: 'mdi-book-open-variant',
          color: '#2395ff',
          bgColor: 'rgba(35, 149, 255, 0.1)',
        },
        {
          label: 'Withdraw Limit',
          value: `${symbol}${limit.toLocaleString()}`,
          icon: 'mdi-account-lock',
          color: '#0FC236',
          bgColor: 'rgba(15, 194, 54, 0.1)',
        },
      ];
    },

    quickActions() {
      return [
        {
          title: 'Deposit',
          subtitle: 'Add funds',
          icon: 'mdi-cash-plus',
          to: '/dashboard/deposit',
          color: '#062455',
          bgColor: 'rgba(6, 36, 85, 0.08)',
        },
        {
          title: 'Transfer',
          subtitle: 'Send money',
          icon: 'mdi-swap-horizontal',
          to: '/dashboard/transfer',
          color: '#2395ff',
          bgColor: 'rgba(35, 149, 255, 0.08)',
        },
        {
          title: 'Withdraw',
          subtitle: 'Cash out',
          icon: 'mdi-currency-usd',
          to: '/dashboard/withdraw',
          color: '#EB5757',
          bgColor: 'rgba(235, 87, 87, 0.08)',
        },
        {
          title: 'Loan',
          subtitle: 'Request funds',
          icon: 'mdi-hand-coin',
          to: '/dashboard/loan',
          color: '#0FC236',
          bgColor: 'rgba(15, 194, 54, 0.08)',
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
.dashboard-home {
  max-width: 1400px;
  margin: 0 auto;
}

.welcome-header {
  padding: 8px 0;
}

.summary-stat-card {
  background: white;
  border-radius: 16px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
  transition: transform 0.2s ease;
}

.summary-stat-card:hover {
  transform: translateY(-2px);
}

.stat-label {
  font-size: 12px;
  color: #646A78;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.stat-value {
  font-size: 20px;
  font-weight: 700;
  color: #062455;
  margin-top: 4px;
  font-family: 'DM Sans', sans-serif;
}

.stat-icon {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.quick-actions-header {
  padding: 0 4px;
}

.quick-actions-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 12px;
}

.quick-action-item {
  background: white;
  border-radius: 14px;
  padding: 16px;
  display: flex;
  align-items: center;
  gap: 14px;
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.04);
  border: 1px solid #f0f0f0;
}

.quick-action-item:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  transform: translateX(2px);
}

.quick-action-icon {
  width: 42px;
  height: 42px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.quick-action-text {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.action-title {
  font-weight: 600;
  color: #062455;
  font-size: 14px;
}

.action-subtitle {
  font-size: 12px;
  color: #646A78;
}
</style>
