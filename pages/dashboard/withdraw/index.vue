<template>
  <div class="withdraw-page">
    <!-- Header -->
    <div class="page-header mb-6">
      <h1 class="text-h5 text-sm-h4 font-weight-bold primary--text mb-1">
        Withdraw Funds
      </h1>
      <p class="text-body-2 text--secondary">
        Request a cryptocurrency withdrawal from your account
      </p>
    </div>

    <v-row class="ma-0">
      <!-- Withdraw Action Card -->
      <v-col cols="12" md="6" class="pa-2">
        <div
          class="withdraw-action-card"
          role="button"
          tabindex="0"
          @click="goToRequest"
          @keydown.enter="goToRequest"
          @keydown.space.prevent="goToRequest"
        >
          <div class="withdraw-card-content">
            <div class="withdraw-icon">
              <v-icon size="36" color="white">mdi-currency-usd</v-icon>
            </div>

            <div class="withdraw-text">
              <span class="withdraw-title">Request Withdrawal</span>
              <span class="withdraw-subtitle">
                Withdraw to your crypto wallet
              </span>
            </div>

            <v-chip
              label
              color="rgba(255,255,255,0.22)"
              text-color="white"
              small
              class="font-weight-medium"
            >
              Instant
            </v-chip>
          </div>

          <div class="withdraw-footer">
            <span>Proceed to request</span>
            <v-icon size="20" color="white">mdi-arrow-right</v-icon>
          </div>
        </div>
      </v-col>

      <!-- Info Panel -->
      <v-col cols="12" md="6" class="pa-2">
        <div class="withdraw-info-panel">
          <div class="info-header">
            <v-icon color="#062455" size="22">mdi-information</v-icon>
            <span class="ml-2 font-weight-medium">Important Notes</span>
          </div>

          <ul class="info-list">
            <li>Minimum withdrawal: $50</li>
            <li>Processing time: 1–24 hours</li>
            <li>Network fees apply</li>
            <li>Ensure wallet address is correct</li>
          </ul>
        </div>
      </v-col>

      <!-- Recent Withdrawals -->
      <v-col cols="12" class="pa-2 mt-4">
        <w-transaction
          category="withdraw"
          title="Recent Withdrawals"
        />
      </v-col>
    </v-row>
  </div>
</template>

<script>
import wTransaction from '~/components/other/wTransaction.vue';

export default {
  name: 'WithdrawPage',
  components: {
    wTransaction,
  },
  layout: 'dashboard',

  methods: {
    goToRequest() {
      this.$router.push('/dashboard/withdraw/request');
    },
  },
};
</script>

<style scoped>
.withdraw-page {
  min-height: 100%;
}

/* ===== Page Header ===== */
.page-header h1 {
  letter-spacing: -0.3px;
}

/* ===== Withdraw Action Card ===== */
.withdraw-action-card {
  background: linear-gradient(145deg, #062455 0%, #0a3d8f 55%, #0d4aa8 100%);
  border-radius: 18px;
  overflow: hidden;
  cursor: pointer;
  transition: transform 0.22s ease, box-shadow 0.22s ease;
  box-shadow: 0 6px 20px rgba(6, 36, 85, 0.28);
  height: 100%;
  min-height: 180px;
  display: flex;
  flex-direction: column;
  user-select: none;
}

.withdraw-action-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 12px 28px rgba(6, 36, 85, 0.35);
}

.withdraw-action-card:active {
  transform: translateY(-1px);
}

.withdraw-card-content {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 24px 22px 18px;
  flex: 1;
}

.withdraw-icon {
  width: 64px;
  height: 64px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.15);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  backdrop-filter: blur(6px);
}

.withdraw-text {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.withdraw-title {
  font-size: 1.2rem;
  font-weight: 700;
  color: white;
  line-height: 1.3;
}

.withdraw-subtitle {
  font-size: 0.85rem;
  color: rgba(255, 255, 255, 0.75);
  margin-top: 3px;
  line-height: 1.35;
}

.withdraw-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 22px;
  background: rgba(0, 0, 0, 0.18);
  color: white;
  font-size: 0.9rem;
  font-weight: 600;
  letter-spacing: 0.2px;
}

.withdraw-footer .v-icon {
  transition: transform 0.2s ease;
}

.withdraw-action-card:hover .withdraw-footer .v-icon {
  transform: translateX(4px);
}

/* ===== Info Panel ===== */
.withdraw-info-panel {
  background: white;
  border-radius: 18px;
  padding: 22px;
  height: 100%;
  min-height: 180px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06),
              0 1px 2px rgba(0, 0, 0, 0.04);
  border: 1px solid #f1f5f9;
  display: flex;
  flex-direction: column;
}

.info-header {
  display: flex;
  align-items: center;
  margin-bottom: 16px;
  color: #1e293b;
  font-size: 0.95rem;
}

.info-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.info-list li {
  position: relative;
  padding-left: 22px;
  font-size: 0.875rem;
  color: #475569;
  line-height: 1.45;
  font-weight: 500;
}

.info-list li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 7px;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #062455;
  opacity: 0.7;
}

/* Responsive */
@media (max-width: 960px) {
  .withdraw-action-card {
    min-height: 160px;
  }

  .withdraw-card-content {
    padding: 20px 18px 14px;
  }

  .withdraw-icon {
    width: 56px;
    height: 56px;
  }

  .withdraw-title {
    font-size: 1.1rem;
  }
}
</style>