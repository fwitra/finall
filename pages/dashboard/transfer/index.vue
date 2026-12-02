<template>
  <div class="transfer-page">
    <!-- Header -->
    <div class="page-header mb-6">
      <h1 class="text-h5 text-sm-h4 font-weight-bold primary--text mb-1">
        Transfer Funds
      </h1>
      <p class="text-body-2 text--secondary">
        Send money domestically or internationally
      </p>
    </div>

    <v-row class="ma-0">
      <!-- Domestic Transfer -->
      <v-col cols="12" md="6" class="pa-2">
        <div
          class="transfer-option-card domestic"
          role="button"
          tabindex="0"
          @click="goToDomestic"
          @keydown.enter="goToDomestic"
          @keydown.space.prevent="goToDomestic"
        >
          <div class="transfer-card-icon">
            <v-icon size="28" color="#062455">mdi-bank</v-icon>
          </div>

          <div class="transfer-card-content">
            <span class="transfer-title">Domestic Transfer</span>
            <span class="transfer-desc">Send to local bank accounts</span>
          </div>

          <v-icon color="#2395ff" size="22">mdi-arrow-right</v-icon>
        </div>
      </v-col>

      <!-- International Transfer -->
      <v-col cols="12" md="6" class="pa-2">
        <div
          class="transfer-option-card international"
          role="button"
          tabindex="0"
          @click="goToInternational"
          @keydown.enter="goToInternational"
          @keydown.space.prevent="goToInternational"
        >
          <div class="transfer-card-icon">
            <v-icon size="28" color="#062455">mdi-earth</v-icon>
          </div>

          <div class="transfer-card-content">
            <span class="transfer-title">International Transfer</span>
            <span class="transfer-desc">Send money worldwide</span>
          </div>

          <v-icon color="#2395ff" size="22">mdi-arrow-right</v-icon>
        </div>
      </v-col>

      <!-- Recent Transfers -->
      <v-col cols="12" class="pa-2 mt-4">
        <w-transaction
          category="transfer"
          title="Recent Transfers"
        />
      </v-col>
    </v-row>
  </div>
</template>

<script>
import wTransaction from '~/components/other/wTransaction.vue';

export default {
  name: 'TransferPage',
  components: {
    wTransaction,
  },
  layout: 'dashboard',

  methods: {
    goToDomestic() {
      this.$router.push('/dashboard/transfer/Domestic');
    },
    goToInternational() {
      this.$router.push('/dashboard/transfer/International');
    },
  },
};
</script>


<style scoped>
.transfer-page {
  min-height: 100%;
}

/* ===== Page Header ===== */
.page-header h1 {
  letter-spacing: -0.3px;
}

/* ===== Transfer Option Cards ===== */
.transfer-option-card {
  background: white;
  border-radius: 16px;
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 16px;
  cursor: pointer;
  transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06),
              0 1px 2px rgba(0, 0, 0, 0.04);
  border: 1px solid #f1f5f9;
  height: 100%;
  min-height: 100px;
  user-select: none;
}

.transfer-option-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(6, 36, 85, 0.12);
  border-color: #dbeafe;
}

.transfer-option-card:active {
  transform: translateY(0);
}

/* Icon container */
.transfer-card-icon {
  width: 56px;
  height: 56px;
  border-radius: 14px;
  background: #eef2ff;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: background-color 0.2s ease;
}

.transfer-option-card:hover .transfer-card-icon {
  background: #e0e7ff;
}

/* Content */
.transfer-card-content {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.transfer-title {
  font-size: 1.05rem;
  font-weight: 700;
  color: #1e293b;
  line-height: 1.3;
}

.transfer-desc {
  font-size: 0.825rem;
  color: #64748b;
  margin-top: 3px;
  line-height: 1.35;
}

/* Optional subtle left accent for visual distinction */
.transfer-option-card.domestic {
  border-left: 4px solid #062455;
}

.transfer-option-card.international {
  border-left: 4px solid #2395ff;
}

/* Responsive */
@media (max-width: 960px) {
  .transfer-option-card {
    min-height: 88px;
    padding: 16px;
  }

  .transfer-card-icon {
    width: 48px;
    height: 48px;
  }

  .transfer-title {
    font-size: 1rem;
  }
}
</style>