<template>
  <div class="copy-trading-page">
    <div class="page-header mb-6">
      <v-btn fab small color="secondary" icon @click="$router.go(-1)" class="mr-3">
        <v-icon>mdi-arrow-left</v-icon>
      </v-btn>
      <div>
        <h1 class="text-h5 text-sm-h4 font-weight-bold primary--text mb-0">Copy Trading</h1>
        <span class="text-body-2 text--secondary">Follow top performing traders</span>
      </div>
    </div>

    <v-row class="ma-0">
      <v-col cols="12" lg="5" class="pa-2">
        <w-wallet-card :type="2" />
      </v-col>

      <v-col v-if="user && user.trader" cols="12" lg="7" class="pa-2">
        <DashboardCard title="Currently Copying">
          <div class="d-flex align-start">
            <v-avatar size="56" color="secondary" class="mr-4">
              <v-img src="/logo1.svg" />
            </v-avatar>
            <div class="flex-grow-1">
              <div class="d-flex align-center justify-space-between mb-1">
                <span class="text-h6 font-weight-bold">{{ user.trader.name }}</span>
                <v-chip label small color="warning" text-color="white">{{ user.trader.risk }} risk</v-chip>
              </div>
              <div class="text-caption text--secondary mb-2">{{ user.trader.achiever }} achiever</div>
              
              <div class="d-flex gap-4">
                <div><div class="text-caption text--secondary">Gain</div><span class="font-weight-bold success--text">+{{ user.trader.gain }}%</span></div>
                <div><div class="text-caption text--secondary">Copiers</div><span class="font-weight-bold">{{ user.trader.coppiers }}</span></div>
                <div><div class="text-caption text--secondary">Commission</div><span class="font-weight-bold">{{ user.trader.commission }}%</span></div>
              </div>
            </div>
          </div>
        </DashboardCard>
      </v-col>
    </v-row>

    <div class="mt-6 px-2">
      <span class="text-subtitle-1 font-weight-bold primary--text">Top Traders</span>
    </div>

    <v-row class="ma-0 mt-3">
      <v-col v-for="(item, i) in traders" :key="i" cols="12" sm="6" lg="4" class="pa-2">
        <div class="trader-card">
          <div class="trader-header">
            <div class="d-flex align-center">
              <v-avatar size="44" color="secondary" class="mr-3">
                <v-img src="/logo1.svg" />
              </v-avatar>
              <div>
                <div class="font-weight-bold">{{ item.name }}</div>
                <div class="text-caption text--secondary">{{ item.achiever }} achiever</div>
              </div>
            </div>
            <v-chip label small color="warning" text-color="white">{{ item.risk || 'Medium' }} risk</v-chip>
          </div>

          <div class="trader-stats">
            <div class="stat"><div class="label">Gain</div><div class="value success--text">+{{ item.gain }}%</div></div>
            <div class="stat"><div class="label">Copiers</div><div class="value">{{ item.coppiers }}</div></div>
            <div class="stat"><div class="label">Commission</div><div class="value">{{ item.commission }}%</div></div>
          </div>

          <div class="trader-footer">
            <div>
              <div class="text-caption text--secondary">Min. Investment</div>
              <div class="font-weight-bold">{{ item.min | currency }}</div>
            </div>
            <v-btn color="secondary" depressed @click="copyTrader(item)">Copy Trader</v-btn>
          </div>
        </div>
      </v-col>
    </v-row>
  </div>
</template>

<script>
import { mapActions, mapGetters } from "vuex";
import wContainer from "~/components/other/wContainer.vue";
import wWalletCard from "~/components/other/wWalletCard.vue";
export default {
  components: { wContainer, wWalletCard },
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
    ...mapGetters({
      user: "authentication/getUser",
      loading: "controller/getLoading",
      state: "admin/getState",
    }),
    traders() {
      return this.state("traders");
    },
  },

  methods: {
    ...mapActions({
      initAlert: "controller/initAlert",
      copyTraderFN: "controller/copyTraderFN",
    }),

    copyTrader(trader) {
      console.log(trader);
      if (this.checkBalance(trader.min)) {
        const payload = this.user;
        payload.trader = trader;

        this.copyTraderFN(payload);
      }
    },

    checkBalance(amount) {
      const balance = this.user && this.user.wallet.deposit;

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
  },
};
</script>

<style></style>
