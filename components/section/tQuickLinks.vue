<template>
  <div>
    <div class="text-h6 text-sm-h5 mb-2 secondary--text">Quick Links</div>
    <div class="">
      <v-btn
        v-for="link in quickLinks"
        :key="link.name"
        text
        exact
        block
        active-class="accent--text font-weight-bold"
        :to="link.route"
        class="text-subtilte-2 text-sm-subtitle-1 text-capitalize justify-start gray--text"
      >
        <v-icon left x-small color="accent">mdi-checkbox-blank-circle</v-icon>
        {{ link.name }}
      </v-btn>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    page: {
      type: String,
      default: "personal",
    },
  },
  computed: {
    quickLinks() {
      const links = {
        personal: [
          {
            name: "Credit Cards",
            route: "/personal-Banking/credit-card",
          },
          {
            name: "Current Accounts",
            route: "/personal-Banking/current-account",
          },
          {
            name: "Savings Account",
            route: "/personal-Banking/savings-account",
          },
          {
            name: "Personal Loan",
            route: "/personal-Banking/personal-loan",
          },
          {
            name: "Mortgages",
            route: "/personal-Banking/mortgages",
          },
          {
            name: "Personal Insurance",
            route: "/personal-Banking/personal-insurance",
          },
        ],

        business: [
          {
            name: "Bank Cards",
            route: "/business-Banking/Bank-cards",
          },
          {
            name: "Deposit",
            route: "/business-Banking/deposit",
          },
          {
            name: "Foreign Drafts",
            route: "/business-Banking/foreign-drafts",
          },
          {
            name: "Interest Checking",
            route: "/business-Banking/interest-checking",
          },
          {
            name: "Electronic Banking",
            route: "/business-Banking/electronic-Banking",
          },
          {
            name: "Money Market Account",
            route: "/business-Banking/money-market-account",
          },
          {
            name: "Small Business Checking",
            route: "/business-Banking/small-business-checking",
          },
          {
            name: "Business Cash Management",
            route: "/business-Banking/business-cash-management",
          },
          {
            name: "Currency Risk Management",
            route: "/business-Banking/currency Risk Management",
          },
        ],

        private: [
          {
            name: "Banking Service",
            route: "/private-Banking/Banking-service",
          },
          {
            name: "Insurance",
            route: "/private-Banking/insurance",
          },
          {
            name: "Offshore & Migrants",
            route: "/private-Banking/offshore-migrants",
          },
        ],
      };

      return links[this.page];
    },
  },
};
</script>

<style>
</style>