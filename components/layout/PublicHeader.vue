<template>
  <v-app-bar
    flat
    fixed
    color="white"
    class="public-header"
    height="72"
    :class="{ 'scrolled': scrolled }"
  >
    <v-container class="py-0">
      <div class="d-flex align-center justify-space-between">
        
        <!-- Logo -->
        <v-btn
          height="48"
          to="/"
          plain
          elevation="0"
          class="font-weight-bold pa-0 transparent "
        >
          <v-img max-width="42" src="/Clogo.svg" />
          <span class="ml-2 text-h6 font-weight-bold primary--text d-none d-sm-inline">
            Aureavan
          </span>
        </v-btn>

        <!-- Desktop Navigation -->
        <div class="d-none d-md-flex align-center">
          <v-btn
            v-for="link in mainLinks"
            :key="link.name"
            text
            :to="link.route"
            exact
            class="nav-link mx-1"
          >
            {{ link.name }}
          </v-btn>

          <!-- Personal Banking Dropdown -->
          <v-menu offset-y open-on-hover>
            <template v-slot:activator="{ on, attrs }">
              <v-btn
                text
                class="nav-link mx-1"
                v-bind="attrs"
                v-on="on"
              >
                Personal Banking
                <v-icon small class="ml-1">mdi-chevron-down</v-icon>
              </v-btn>
            </template>
            <v-list class="py-2">
              <v-list-item
                v-for="item in personalBankingLinks"
                :key="item.name"
                :to="item.route"
                dense
              >
                <v-list-item-title class="text-subtitle-2">{{ item.name }}</v-list-item-title>
              </v-list-item>
            </v-list>
          </v-menu>

          <!-- Private Banking Dropdown -->
          <v-menu offset-y open-on-hover>
            <template v-slot:activator="{ on, attrs }">
              <v-btn
                text
                class="nav-link mx-1"
                v-bind="attrs"
                v-on="on"
              >
                Private Banking
                <v-icon small class="ml-1">mdi-chevron-down</v-icon>
              </v-btn>
            </template>
            <v-list class="py-2">
              <v-list-item
                v-for="item in privateBankingLinks"
                :key="item.name"
                :to="item.route"
                dense
              >
                <v-list-item-title class="text-subtitle-2">{{ item.name }}</v-list-item-title>
              </v-list-item>
            </v-list>
          </v-menu>
        </div>

        <v-spacer />

        <!-- Right Side Actions -->
        <div class="d-flex align-center">
          <v-google-translate class="mr-2 d-none d-sm-block" />

          <v-btn
            to="/login"
            text
            class="mr-2 d-none d-sm-inline-block"
            color="primary"
          >
            Sign In
          </v-btn>

          <v-btn
            to="/register"
            color="secondary"
            class="white--text font-weight-medium px-5"
            depressed
            rounded
          >
            Open Account
          </v-btn>

          <!-- Mobile Menu -->
          <v-btn
            icon
            class="d-md-none ml-2"
            @click="$emit('open-mobile-nav')"
          >
            <v-icon>mdi-menu</v-icon>
          </v-btn>
        </div>
      </div>
    </v-container>
  </v-app-bar>
</template>

<script>
export default {
  data() {
    return {
      scrolled: false,
    };
  },
  computed: {
    mainLinks() {
      return [
        { name: 'Home', route: '/' },
        { name: 'Careers', route: '/careers' },
        { name: 'Contact', route: '/contact' },
      ];
    },
    personalBankingLinks() {
      return [
        { name: 'Credit Cards', route: '/personal-banking/credit-card' },
        { name: 'Current Account', route: '/personal-banking/current-account' },
        { name: 'Savings Account', route: '/personal-banking/savings-account' },
        { name: 'Personal Loans', route: '/personal-banking/personal-loan' },
        { name: 'Mortgages', route: '/personal-banking/mortgages' },
        { name: 'Insurance', route: '/personal-banking/personal-insurance' },
      ];
    },
    privateBankingLinks() {
      return [
        { name: 'Banking Services', route: '/private-banking/banking-services' },
        { name: 'Insurance', route: '/private-banking/insurance' },
        { name: 'Offshore & Migrants', route: '/private-banking/offshore-migrants' },
      ];
    },
  },
  mounted() {
    window.addEventListener('scroll', this.handleScroll);
  },
  beforeDestroy() {
    window.removeEventListener('scroll', this.handleScroll);
  },
  methods: {
    handleScroll() {
      this.scrolled = window.scrollY > 20;
    },
  },
};
</script>

<style scoped>
.public-header {
  transition: all 0.3s ease;
  border-bottom: 1px solid transparent;
}

.public-header.scrolled {
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  border-bottom: 1px solid #f0f0f0;
  background: rgba(255, 255, 255, 0.98) !important;
}

.nav-link {
  color: #062455;
  font-weight: 500;
  text-transform: none;
  transition: color 0.2s ease;
}

.nav-link:hover {
  color: #2395ff;
}
</style>
