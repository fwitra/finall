<template>
  <v-app class="public-app">
    <!-- Modern Attractive Header -->
    <PublicHeader @open-mobile-nav="drawer = true" />

    <head>
      <!-- Smartsupp Live Chat script -->
      <script type="text/javascript">
        var _smartsupp = _smartsupp || {};
        _smartsupp.key = "b7c3ae029edd41deab0f669d417d403afff79216";
        window.smartsupp ||
          (function (d) {
            var s,
              c,
              o = (smartsupp = function () {
                o._.push(arguments);
              });
            o._ = [];
            s = d.getElementsByTagName("script")[0];
            c = d.createElement("script");
            c.type = "text/javascript";
            c.charset = "utf-8";
            c.async = true;
            c.src = "https://www.smartsuppchat.com/loader.js?";
            s.parentNode.insertBefore(c, s);
          })(document);
      </script>
      <!-- <noscript>Powered by <a href="https://www.smartsupp.com" target="_blank">Smartsupp</a></noscript> -->
    </head>

    <!-- Mobile Navigation Drawer -->
    <!-- <v-navigation-drawer
      v-model="drawer"
      fixed
      temporary
      left
      width="300"
      class="mobile-nav"
    >
      <div class="pa-4">
        <div class="d-flex align-center justify-space-between mb-6">
          <v-btn height="48" text to="/" class="pa-0">
            <v-img max-width="36" src="/Clogo.svg" />
            <span class="ml-2 font-weight-bold primary--text">Aureavan</span>
          </v-btn>
          <v-btn icon @click="drawer = false">
            <v-icon>mdi-close</v-icon>
          </v-btn>
        </div>
        </div>

        <v-list nav dense>
          <v-list-item to="/" @click="drawer = false">Home</v-list-item>
          <v-list-item to="/careers" @click="drawer = false">Careers</v-list-item>
          <v-list-item to="/contact" @click="drawer = false">Contact</v-list-item>

          <v-divider class="my-3" />

          <v-subheader class="text-caption grey--text px-0">Personal Banking</v-subheader>
          <v-list-item
            v-for="item in personalBankingLinks"
            :key="item.name"
            :to="item.route"
            @click="drawer = false"
            dense
          >
            {{ item.name }}
          </v-list-item>

          <v-subheader class="text-caption grey--text px-0 mt-3">Private Banking</v-subheader>
          <v-list-item
            v-for="item in privateBankingLinks"
            :key="item.name"
            :to="item.route"
            @click="drawer = false"
            dense
          >
            {{ item.name }}
          </v-list-item>
        </v-list>

        <v-divider class="my-4" />

        <v-btn to="/login" block outlined class="mb-2">Sign In</v-btn>
        <v-btn to="/register" block color="secondary" class="white--text">Open Account</v-btn>
      </v-list>
    </v-navigation-drawer> -->
    <v-navigation-drawer
      v-model="drawer"
      fixed
      temporary
      left
      dark
      width="500"
      class="transparent"
      style="backdrop-filter: blur(5px)"
    >
      <!-- class="dark"
      style="max-width: 90%" -->

      <v-list dark color="secondary--text" nav class="px-4">
        <v-list-item class="my-4 text-center">
          <v-btn height="90" text x-large to="/" class="font-weight-bold mx-0">
            <v-img max-width="70" src="/logo8.svg" />
          </v-btn>
          <VSpacer />
          <v-btn
            @click="drawer = false"
            height="90"
            text
            x-large
            icon
            fab
            class="font-weight-bold mx-0"
          >
            <VIcon color="tertiary" x-large>mdi-close</VIcon>
          </v-btn>
        </v-list-item>

        <v-list-group
          active-class="secondary--text font-weight-bold"
          v-for="item in navLinks"
          :key="item.name"
        >
          <template v-slot:activator>
            <v-list-item-content>
              <v-list-item-title
                v-text="item.name"
                class="text-h6 tertiary--text"
              ></v-list-item-title>
            </v-list-item-content>
          </template>

          <v-list-item
            :to="child.route"
            v-for="child in item.links"
            :key="child.name"
            dense
            class="font-weight-light"
          >
            <v-list-item-content>
              <v-list-item-title
                class="text-subtitle-2 tertiary--text"
                v-text="child.name"
              ></v-list-item-title>
            </v-list-item-content>
          </v-list-item>
        </v-list-group>

        <v-list-item-group>
          <v-list-item
            active-class="secondary--text font-weight-bold "
            v-for="link in mainLinks"
            :key="link.name"
            exact
            :to="link.route"
            class="font-weight-light"
          >
            <v-list-item-title class="tertiary--text text-h6">{{
              link.name
            }}</v-list-item-title>
          </v-list-item>
        </v-list-item-group>

        <v-spacer />
        <v-btn
          block
          to="/register"
          depressed
          color="secondary primary--text"
          x-large
          class="text-capitalize my-4 rounded-xl font-weight-bold"
        >
          Get started
          <v-icon right size="20" color="primary">mdi-arrow-right</v-icon>
        </v-btn>
        <v-btn
          block
          to="/login"
          depressed
          outlined
          color="secondary "
          x-large
          class="text-capitalize my-4 rounded-xl font-weight-bold"
        >
          Sign in
          <v-icon right size="20">mdi-arrow-right</v-icon>
        </v-btn>
      </v-list>
    </v-navigation-drawer>
    <p-side-bar />

    <!-- Main Content -->
    <v-main class="public-main">
      <popup />

      <v-alert
        v-if="$nuxt.isOffline"
        type="warning"
        dense
        class="ma-2"
        icon="mdi-wifi-strength-alert-outline"
      >
        Unable to verify your internet connection
      </v-alert>

      <p-alert />

      <v-slide-y-transition mode="out-in">
        <keep-alive>
          <nuxt />
        </keep-alive>
      </v-slide-y-transition>
    </v-main>

    <!-- Modern Attractive Footer -->
    <PublicFooter @subscribe="handleSubscribe" />
  </v-app>
</template>

<script>
import { mapGetters, mapMutations, mapActions } from "vuex";
import PAlert from "~/components/other/pAlert.vue";
import Popup from "~/components/other/popup.vue";
import PSideBar from "~/components/other/pSideBar.vue";
import PublicHeader from "~/components/layout/PublicHeader.vue";
import PublicFooter from "~/components/layout/PublicFooter.vue";

export default {
  components: {
    PAlert,
    PSideBar,
    Popup,
    PublicHeader,
    PublicFooter,
  },
  data: () => ({
    tab: null,

    valid: true,
    email: "",
    emailRules: [
      (v) => !!v || "E-mail is required",
      (v) => /.+@.+\..+/.test(v) || "E-mail must be valid",
    ],
    navLinks: [
      // {
      //   name: "Home",
      //   route: "/",
      //   links: [],
      // },
      {
        name: "Personal Banking",
        links: [
          {
            name: "Credit Cards",
            route: "/personal-banking/credit-card",
          },
          {
            name: "Current Accounts",
            route: "/personal-banking/current-account",
          },
          {
            name: "Savings Account",
            route: "/personal-banking/savings-account",
          },
          {
            name: "Personal Loan",
            route: "/personal-banking/personal-loan",
          },
          {
            name: "Mortgages",
            route: "/personal-banking/mortgages",
          },
          {
            name: "Personal Insurance",
            route: "/personal-banking/personal-insurance",
          },
        ],
      },
      // {
      //   name: "Business Banking",
      //   links: [
      //     {
      //       name: "Bank Cards",
      //       route: "/business-Banking/Bank-cards",
      //     },
      //     {
      //       name: "Deposit",
      //       route: "/business-Banking/deposit",
      //     },
      //     {
      //       name: "Foreign Drafts",
      //       route: "/business-Banking/foreign-drafts",
      //     },
      //     {
      //       name: "Interest Checking",
      //       route: "/business-Banking/interest-checking",
      //     },
      //     {
      //       name: "Electronic Banking",
      //       route: "/business-Banking/electronic-Banking",
      //     },
      //     {
      //       name: "Money Market Account",
      //       route: "/business-Banking/money-market-account",
      //     },
      //     {
      //       name: "Small Business Checking",
      //       route: "/business-Banking/small-business-checking",
      //     },
      //     {
      //       name: "Business Cash Management",
      //       route: "/business-Banking/business-cash-management",
      //     },
      //     {
      //       name: "Currency Risk Management",
      //       route: "/business-Banking/currency Risk Management",
      //     },
      //   ],
      // },
      {
        name: "Private Banking",
        links: [
          {
            name: "Banking Service",
            route: "/private-Banking/banking-services",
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
      },
      // {
      //   name: "Careers",
      //   route: "/careers",
      // },
      // {
      //   name: "FAQs",
      //   route: "/faqs",
      // },
      // {
      //   name: "Contact",
      //   route: "/contact",
      // },
    ],

    messages: 2,
    drawer: false,
    permanent: true,
    color: "text1",
    socialLink: [
      {
        name: "facebook",
        to: "https://facebook.com",
        icon: "mdi-facebook",
      },
      {
        name: "twitter",
        to: "https://twitter.com",
        icon: "mdi-twitter",
      },
      {
        name: "instagram",
        to: "https://instagram.com",
        icon: "mdi-instagram",
      },
      {
        name: "whatsapp",
        to: "/",
        icon: "mdi-whatsapp",
      },
    ],
  }),

  async created() {
    // await this.$store.dispatch("controller/runApp");
  },
  head() {
    return {
      link: [
        {
          rel: "preconnect",
          href: "https://fonts.gstatic.com",
        },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Karla:wght@200;300;500;700;800&family=Open+Sans:wght@300;400;600&display=swap",
        },
        {
          rel: "stylesheet",
          href: "https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.0.0/animate.min.css",
        },
        {
          rel: "stylesheet",
          href: "https://use.fontawesome.com/releases/v5.15.1/css/all.css",
        },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600&display=swap",
        },
      ],
      script: [
        {
          src: "//widgets.coingecko.com/coingecko-coin-converter-widget.js",
        },
        {
          src: "https://www.livecoinwatch.com/static/lcw-widget.js",
        },
        {
          src: "https://files.coinmarketcap.com/static/widget/currency.js",
        },
        // { src: "//code.tidio.co/wxk4tdkhyno4vjxcvtuvz8egsz8g1hhi.js" },
        // { src: "https://static.elfsight.com/platform/platform.js" }
      ],
      // script: [{ src: "//code.tidio.co/fgkcfomktgvxw8pxxyuel23pahxsx2ae.js" }],
    };
  },

  computed: {
    ...mapGetters({
      user: "authentication/getUser",
      activePage: "controller/getActivePage",
      sideBar: "controller/getSideBar",
    }),
    mainLinks() {
      const arr = [
        { name: "Home", route: "/", icon: "mdi-home-variant" },
        { name: "Career", route: "/careers", icon: "mdi-home-variant" },
        // {
        //   name: "Credit Card",
        //   route: "/personal-Banking/credit-card",
        //   icon: "mdi-home-variant",
        // },
        // {
        //   name: "About",
        //   route: "/about",
        //   icon: "mdi-finance",
        // },

        // {
        //   name: "Trade",
        //   route: "/trade",
        //   icon: "mdi-wallet",
        // },

        {
          name: "Contact",
          route: "/contact",
          icon: "mdi-account",
        },
      ];
      // if (this.user && this.user.role.name === 'admin') {
      //   arr.unshift({ name: 'Admin', route: '/admin', icon: 'mdi-account-tie' })
      // }
      return arr;
    },
  },

  methods: {
    ...mapMutations({ setActivePage: "controller/setActivePage" }),
    ...mapActions({ initAlert: "controller/initAlert" }),
    switchPage(page) {
      this.setActivePage(page);
    },
    goto(page, to) {
      this.$router.push(to);
      this.setActivePage(page);
    },

    logout() {
      this.$store.dispatch("authentication/logoutUser");
    },
  },
};
</script>

<style scoped>
.logo.v-btn:before {
  background-color: transparent;
}

.relative {
  position: relative;
}
.absolute {
  width: 100vw;
  position: absolute;
  z-index: 99;
  top: 0;
  left: 0;
}
.v-btn:before {
  background-color: transparent;
}
.karla {
  font-family: "Karla", sans-serif;
}
.openSans {
  font-family: "Open Sans", sans-serif;
}
.playfair {
  font-family: "Playfair Display", serif;
}
.dmSans {
  font-family: "DM Sans", sans-serif;
}
.home-active {
  color: #062455;
}
.navicon-active,
.home-active,
.footer-active {
  transition: all 0.3s ease-in-out;
}
.footer-active {
  color: #fff4c8;
}
.footer-active:hover {
  color: #2395ff;
}
.home-active:hover {
  color: #2395ff;
}

.navicon-active:hover {
  color: #2395ff;
}

.footerGradient {
  background: linear-gradient(to right, rgb(201, 218, 255), #f1ffbe);
}
@media only screen and (max-width: 600px) {
}
</style>
