<template>
  <v-card class="premium-wallet-card" rounded="xl" flat>
    <!-- Soft decorative shapes -->
    <div class="wallet-decor wallet-decor--1"></div>
    <div class="wallet-decor wallet-decor--2"></div>

    <v-card-text class="wallet-content pa-6">
      <!-- Header -->
      <div class="d-flex justify-space-between align-start mb-5">
        <div>
          <div class="wallet-label">Available Balance</div>
          <div class="wallet-balance text-h4 text-sm-h3 font-weight-bold mt-1">
            {{ formattedBalance }}
          </div>
        </div>

        <div class="wallet-icon-wrapper">
          <v-icon size="26" color="white">mdi-wallet</v-icon>
        </div>
      </div>

      <!-- Book Balance + Status -->
      <div class="d-flex align-center mb-6">
        <div class="flex-grow-1">
          <div class="wallet-label">Book Balance</div>
          <div class="wallet-book text-h6 font-weight-bold mt-1">
            {{ formattedBook }}
          </div>
        </div>

        <v-chip
          small
          label
          class="wallet-status-chip"
          color="rgba(255,255,255,0.18)"
          text-color="white"
        >
          <v-icon small left>mdi-check-circle</v-icon>
          Active
        </v-chip>
      </div>

      <!-- Quick Actions (grid) -->
      <div v-if="showQuickActions" class="wallet-actions">
        <div
          v-for="btn in buttons"
          :key="btn.title"
          v-ripple
          class="wallet-action-btn"
          role="button"
          tabindex="0"
          @click="navigate(btn.to)"
          @keydown.enter="navigate(btn.to)"
          @keydown.space.prevent="navigate(btn.to)"
        >
          <div class="action-icon">
            <v-icon size="18" color="#062455">{{ btn.icon }}</v-icon>
          </div>
          <span class="action-label">{{ btn.title }}</span>
        </div>
      </div>

      <!-- Single Action Button -->
      <div v-if="hasSingleBtn" class="mt-4">
        <v-btn
          large
          block
          depressed
          class="wallet-action-btn-primary"
          @click="navigate(btn.route)"
        >
          <v-icon left size="20">mdi-arrow-right</v-icon>
          {{ btn.name }}
        </v-btn>
      </div>

      <!-- Double Action Buttons -->
      <v-row v-if="hasDoubleBtn" class="ma-0 mt-4" dense>
        <v-col cols="6" class="pr-2">
          <v-btn
            large
            block
            depressed
            class="wallet-action-btn-primary"
            @click="navigate(btn.route)"
          >
            {{ btn.name }}
          </v-btn>
        </v-col>
        <v-col cols="6" class="pl-2">
          <v-btn
            large
            block
            depressed
            class="wallet-action-btn-secondary"
            @click="navigate(btn.secondRoute)"
          >
            {{ btn.secondName }}
          </v-btn>
        </v-col>
      </v-row>
    </v-card-text>
  </v-card>
</template>

<script>
import { mapGetters } from 'vuex';

export default {
  name: 'PremiumWalletCard',

  props: {
    walletName: {
      type: String,
      default: 'balance',
    },
    secondWallet: {
      type: String,
      default: 'book',
    },
    type: {
      type: [Number, String],
      default: 'all',
    },
    btn: {
      type: [Boolean, Object],
      default: false,
    },
  },

  computed: {
    ...mapGetters({
      user: 'authentication/getUser',
    }),

    wallet() {
      return this.user?.wallet ?? null;
    },

    symbol() {
      return this.user?.symbol ?? '';
    },

    formattedBalance() {
      return this.formatCurrency(this.wallet?.balance);
    },

    formattedBook() {
      return this.formatCurrency(this.wallet?.book);
    },

    showQuickActions() {
      return this.type === 'all' || this.type === 'all';
    },

    hasSingleBtn() {
      return this.btn && !this.btn.double;
    },

    hasDoubleBtn() {
      return this.btn && this.btn.double;
    },

    buttons() {
      return [
        {
          title: 'Deposit',
          icon: 'mdi-cash-plus',
          to: '/dashboard/deposit',
        },
        {
          title: 'Transfer',
          icon: 'mdi-bank-transfer',
          to: '/dashboard/transfer',
        },
        {
          title: 'Card',
          icon: 'mdi-credit-card-outline',
          to: '/dashboard/card',
        },
        {
          title: 'Loan',
          icon: 'mdi-hand-coin',
          to: '/dashboard/loan',
        },
      ];
    },
  },

  methods: {
    formatCurrency(value) {
      if (value == null || isNaN(Number(value))) {
        return `${this.symbol}0.00`;
      }
      return `${this.symbol}${Number(value).toLocaleString(undefined, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`;
    },

    navigate(path) {
      if (path) {
        this.$router.push(path);
      }
    },
  },
};
</script>

<style scoped>
.premium-wallet-card {
  position: relative;
  overflow: hidden;
  border-radius: 20px !important;
  background: linear-gradient(145deg, #062455 0%, #0a3d8f 48%, #0d4aa8 100%);
  box-shadow:
    0 10px 28px rgba(6, 36, 85, 0.28),
    0 4px 10px rgba(6, 36, 85, 0.12);
}

/* Soft decorative circles */
.wallet-decor {
  position: absolute;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.06);
  pointer-events: none;
  z-index: 0;
}

.wallet-decor--1 {
  width: 180px;
  height: 180px;
  top: -60px;
  right: -40px;
}

.wallet-decor--2 {
  width: 120px;
  height: 120px;
  bottom: -40px;
  left: -30px;
  background: rgba(255, 255, 255, 0.04);
}

.wallet-content {
  position: relative;
  z-index: 1;
  color: white;
}

/* Labels */
.wallet-label {
  color: rgba(255, 255, 255, 0.72);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.6px;
  text-transform: uppercase;
}

/* Balances */
.wallet-balance {
  letter-spacing: -0.6px;
  line-height: 1.15;
  color: white;
}

.wallet-book {
  letter-spacing: -0.3px;
  color: white;
}

/* Icon */
.wallet-icon-wrapper {
  width: 50px;
  height: 50px;
  background: rgba(255, 255, 255, 0.14);
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  backdrop-filter: blur(8px);
  flex-shrink: 0;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

/* Status chip */
.wallet-status-chip {
  font-weight: 600;
  border-radius: 20px !important;
  letter-spacing: 0.2px;
}

/* Quick action grid */
.wallet-actions {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
}

.wallet-action-btn {
  background: rgba(255, 255, 255, 0.96);
  border-radius: 14px;
  padding: 12px 6px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  cursor: pointer;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  user-select: none;
}

.wallet-action-btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.14);
}

.wallet-action-btn:active {
  transform: translateY(-1px);
}

.action-icon {
  width: 34px;
  height: 34px;
  background: #eef2ff;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.action-label {
  font-size: 11px;
  font-weight: 700;
  color: #062455;
  letter-spacing: 0.2px;
}

/* Primary / Secondary buttons */
.wallet-action-btn-primary {
  background: white !important;
  color: #062455 !important;
  font-weight: 700 !important;
  text-transform: none !important;
  letter-spacing: 0.2px;
  border-radius: 12px !important;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.12) !important;
  height: 48px !important;
}

.wallet-action-btn-primary:hover {
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.16) !important;
}

.wallet-action-btn-secondary {
  background: rgba(255, 255, 255, 0.18) !important;
  color: white !important;
  font-weight: 700 !important;
  text-transform: none !important;
  letter-spacing: 0.2px;
  border-radius: 12px !important;
  border: 1px solid rgba(255, 255, 255, 0.25) !important;
  height: 48px !important;
}

.wallet-action-btn-secondary:hover {
  background: rgba(255, 255, 255, 0.26) !important;
}

/* Responsive */
@media (max-width: 600px) {
  .wallet-actions {
    gap: 8px;
  }

  .wallet-action-btn {
    padding: 10px 4px;
  }

  .action-label {
    font-size: 10px;
  }
}
</style>