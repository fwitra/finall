<template>
  <div class="loan-page">
    <!-- Header -->
    <div class="page-header mb-6">
      <h1 class="text-h5 text-sm-h4 font-weight-bold primary--text mb-1">
        Loan Center
      </h1>
      <p class="text-body-2 text--secondary">
        Access flexible financing solutions
      </p>
    </div>

    <v-row class="ma-0">
      <!-- Loan Action Card -->
      <v-col cols="12" md="6" class="pa-2">
        <div
          class="loan-action-card"
          role="button"
          tabindex="0"
          @click="goToRequest"
          @keydown.enter="goToRequest"
          @keydown.space.prevent="goToRequest"
        >
          <div class="loan-card-content">
            <div class="loan-icon">
              <v-icon size="36" color="white">mdi-hand-coin</v-icon>
            </div>

            <div class="loan-text">
              <span class="loan-title">Request a Loan</span>
              <span class="loan-subtitle">Apply for instant financing</span>
            </div>
          </div>

          <div class="loan-footer">
            <span>Get started</span>
            <v-icon size="20" color="white">mdi-arrow-right</v-icon>
          </div>
        </div>
      </v-col>

      <!-- Loan Benefits -->
      <v-col cols="12" md="6" class="pa-2">
        <div class="loan-benefits-card">
          <div class="benefits-title">Why choose our loans?</div>

          <div class="benefit-item">
            <v-icon color="#0FC236" size="18">mdi-check-circle</v-icon>
            <span>Competitive interest rates</span>
          </div>

          <div class="benefit-item">
            <v-icon color="#0FC236" size="18">mdi-check-circle</v-icon>
            <span>Flexible repayment plans</span>
          </div>

          <div class="benefit-item">
            <v-icon color="#0FC236" size="18">mdi-check-circle</v-icon>
            <span>Fast approval process</span>
          </div>
        </div>
      </v-col>

      <!-- Recent Loans -->
      <v-col cols="12" class="pa-2 mt-4">
        <w-transaction
          category="loan"
          title="Recent Loans"
        />
      </v-col>
    </v-row>
  </div>
</template>

<script>
import wTransaction from '~/components/other/wTransaction.vue';

export default {
  name: 'LoanPage',
  components: {
    wTransaction,
  },
  layout: 'dashboard',

  methods: {
    goToRequest() {
      this.$router.push('/dashboard/loan/request');
    },
  },
};
</script>

<style scoped>
.loan-page {
  min-height: 100%;
}

/* ===== Page Header ===== */
.page-header h1 {
  letter-spacing: -0.3px;
}

/* ===== Loan Action Card ===== */
.loan-action-card {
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

.loan-action-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 12px 28px rgba(6, 36, 85, 0.35);
}

.loan-action-card:active {
  transform: translateY(-1px);
}

.loan-card-content {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 24px 22px 18px;
  flex: 1;
}

.loan-icon {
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

.loan-text {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.loan-title {
  font-size: 1.2rem;
  font-weight: 700;
  color: white;
  line-height: 1.3;
  display: block;
}

.loan-subtitle {
  font-size: 0.85rem;
  color: rgba(255, 255, 255, 0.75);
  margin-top: 3px;
  line-height: 1.35;
  display: block;
}

.loan-footer {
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

.loan-footer .v-icon {
  transition: transform 0.2s ease;
}

.loan-action-card:hover .loan-footer .v-icon {
  transform: translateX(4px);
}

/* ===== Benefits Card ===== */
.loan-benefits-card {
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

.benefits-title {
  font-size: 0.95rem;
  font-weight: 600;
  color: #1e293b;
  margin-bottom: 16px;
}

.benefit-item {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 12px;
  font-size: 0.875rem;
  color: #475569;
  font-weight: 500;
  line-height: 1.4;
}

.benefit-item:last-child {
  margin-bottom: 0;
}

.benefit-item .v-icon {
  flex-shrink: 0;
}

/* Responsive */
@media (max-width: 960px) {
  .loan-action-card {
    min-height: 160px;
  }

  .loan-card-content {
    padding: 20px 18px 14px;
  }

  .loan-icon {
    width: 56px;
    height: 56px;
  }

  .loan-title {
    font-size: 1.1rem;
  }
}
</style>