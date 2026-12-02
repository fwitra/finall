<!-- <template>
  <div class="deposit-page">
    <div class="page-header mb-6">
      <h1 class="text-h5 text-sm-h4 font-weight-bold primary--text mb-1">Online</h1>
      <p class="text-body-2 text--secondary">Fund your account securely using cryptocurrency</p>
    </div>

    <v-row class="ma-0">
      <v-col cols="12" md="6" class="pa-2">
        <div class="deposit-action-card" @click="$router.push('/dashboard/deposit/online')">
          <div class="action-card-content">
            <div class="action-icon-large">
              <v-icon size="36" color="white">mdi-cash-plus</v-icon>
            </div>w
            <div class="action-text">
              <span class="action-title">Make a Deposit</span>
              <span class="action-subtitle">Deposit via cryptocurrency</span>
            </div>
            <v-icon color="#2395ff" size="28">mdi-arrow-right-circle</v-icon>
          </div>
        </div>
      </v-col>

      <v-col cols="12" md="6" class="pa-2">
        <div class="info-card">
          <div class="info-row">
            <v-icon color="#062455" size="20">mdi-information-outline</v-icon>
            <span class="info-text ml-2">Deposits are processed within 24 hours</span>
          </div>
          <div class="info-row mt-2">
            <v-icon color="#062455" size="20">mdi-shield-check</v-icon>
            <span class="info-text ml-2">All transactions are encrypted and secure</span>
          </div>
        </div>
      </v-col>

      <v-col cols="12" class="pa-2 mt-4">
        <w-transaction category="deposit" :title="'Recent Deposits'" />
      </v-col>
    </v-row>
  </div>
</template>

<script>
import wWalletCard from "~/components/other/wWalletCard.vue";
import wContainer from "~/components/other/wContainer.vue";
import wTransaction from "~/components/other/wTransaction.vue";
import WActionsCard from "@/components/other/wActionsCard.vue";
export default {
  components: { wWalletCard, WActionsCard, wTransaction, wContainer },
  layout: "dashboard",

  computed: {
    actions() {
      return [
        {
          title: `Fund Via<br/> Crypto`,
          to: "/dashboard/deposit/crypto",
        },
        {
          title: `Fund Via <br/>Local Bank`,
          to: "/dashboard/deposit/Bank",
        },
      ];
    },
  },
};
</script>

<style></style> -->


<template>
  <div class="deposit-page">
    <!-- Page Header -->
    <div class="page-header mb-6">
      <h1 class="text-h5 text-sm-h4 font-weight-bold primary--text mb-1">
        Online Deposit
      </h1>
      <p class="text-body-2 text--secondary">
        Fund your account securely and track recent activity
      </p>
    </div>

    <v-row class="ma-0">
      <!-- Deposit Action Card -->
      <v-col cols="12" md="6" class="pa-2">
        <div
          class="deposit-action-card"
          role="button"
          tabindex="0"
          @click="goToDeposit"
          @keydown.enter="goToDeposit"
          @keydown.space.prevent="goToDeposit"
        >
          <div class="action-card-content">
            <div class="action-icon-large">
              <v-icon size="36" color="white">mdi-cash-plus</v-icon>
            </div>

            <div class="action-text">
              <span class="action-title">Make a Deposit</span>
              <span class="action-subtitle">
                Instant & secure online funding
              </span>
            </div>

            <v-icon color="#2395ff" size="28">mdi-arrow-right-circle</v-icon>
          </div>
        </div>
      </v-col>

      <!-- Info Card -->
      <v-col cols="12" md="6" class="pa-2">
        <div class="info-card">
          <div class="info-row">
            <v-icon color="#062455" size="20">mdi-information-outline</v-icon>
            <span class="info-text">
              Deposits are usually processed within 24 hours
            </span>
          </div>

          <div class="info-row mt-3">
            <v-icon color="#062455" size="20">mdi-shield-check</v-icon>
            <span class="info-text">
              All transactions are encrypted and secure
            </span>
          </div>
        </div>
      </v-col>

      <!-- Recent Transactions -->
      <v-col cols="12" class="pa-2 mt-4">
        <w-transaction
          category="deposit"
          title="Recent Deposits"
        />
      </v-col>
    </v-row>
  </div>
</template>

<script>
import wTransaction from '~/components/other/wTransaction.vue';

export default {
  name: 'OnlineDepositPage',
  components: {
    wTransaction,
  },
  layout: 'dashboard',

  methods: {
    goToDeposit() {
      this.$router.push('/dashboard/deposit/online');
    },
  },
};
</script>

<style scoped>
.deposit-page {
  min-height: 100%;
}

/* ===== Page Header ===== */
.page-header {
  margin-bottom: 8px;
}

.page-header h1 {
  letter-spacing: -0.3px;
}

/* ===== Deposit Action Card ===== */
.deposit-action-card {
  background: linear-gradient(135deg, #062455 0%, #0a3d8f 100%);
  border-radius: 16px;
  padding: 24px 20px;
  cursor: pointer;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  box-shadow: 0 4px 14px rgba(6, 36, 85, 0.25);
  height: 100%;
  min-height: 120px;
  display: flex;
  align-items: center;
  user-select: none;
}

.deposit-action-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(6, 36, 85, 0.3);
}

.deposit-action-card:active {
  transform: translateY(0);
}

.action-card-content {
  display: flex;
  align-items: center;
  width: 100%;
  gap: 16px;
}

.action-icon-large {
  width: 64px;
  height: 64px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.15);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  backdrop-filter: blur(4px);
}

.action-text {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.action-title {
  font-size: 1.25rem;
  font-weight: 700;
  color: white;
  line-height: 1.3;
}

.action-subtitle {
  font-size: 0.875rem;
  color: rgba(255, 255, 255, 0.75);
  margin-top: 2px;
  line-height: 1.3;
}

/* ===== Info Card ===== */
.info-card {
  background: white;
  border-radius: 16px;
  padding: 20px;
  height: 100%;
  min-height: 120px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06),
              0 1px 2px rgba(0, 0, 0, 0.04);
  border: 1px solid #f1f5f9;
}

.info-row {
  display: flex;
  align-items: flex-start;
  gap: 10px;
}

.info-text {
  font-size: 0.875rem;
  color: #475569;
  line-height: 1.45;
  font-weight: 500;
}

/* ===== Responsive tweaks ===== */
@media (max-width: 960px) {
  .deposit-action-card {
    min-height: 100px;
  }

  .action-icon-large {
    width: 56px;
    height: 56px;
  }

  .action-title {
    font-size: 1.1rem;
  }
}
</style>