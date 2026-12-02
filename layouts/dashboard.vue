<template>
  <v-app class="app-layout">
    <!-- Top Navigation Header -->
    <DashboardHeader
      :active-page="activePage"
      :user-name="userName"
      :user-avatar="userAvatar"
      :notification-count="notificationCount"
      :show-search="false"
      @toggle-drawer="toggleDrawer"
      @switch-page="switchPage"
      @logout="logout"
      @search="handleSearch"
    />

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

    <!-- Sidebar Navigation (reverted to original style) -->
    <v-navigation-drawer
      v-model="drawer"
      :mini-variant.sync="mini"
      app
      :touchless="false"
      src="/bg/pattern.png"
      width="220"
      mobile-breakpoint="700"
      class="gradient"
    >
      <v-list-item class="px-2">
        <v-list-item-title class="text-h4 font-weight-bold pa-2">
          <v-img height="60" contain src="/logo4.svg" />
        </v-list-item-title>
        <v-btn icon @click.stop="mini = !mini">
          <v-icon color="secondary"> mdi-chevron-left </v-icon>
        </v-btn>
      </v-list-item>
      <v-divider />
      <v-list>
        <v-list-item
          v-for="link in sideLinks"
          :key="link.name"
          :to="link.route"
          exact
          link
          dark
          active-class="secondary--text white font-weight-medium"
          class="my-0 text-subtitle-2 font-weight-light"
          @click="switchPage(link.name)"
        >
          <v-list-item-icon>
            <v-icon size="20" color="">{{ link.icon }}</v-icon>
          </v-list-item-icon>
          <v-list-item-content>
            <v-list-item-title class="text-subtitle-1">{{
              link.name
            }}</v-list-item-title>
          </v-list-item-content>
        </v-list-item>
      </v-list>
      <v-divider />
      <v-list nav class="my-0 text-subtitle-2 font-weight-medium">
        <v-list-item @click="logout">
          <v-list-item-icon>
            <v-icon size="20" color="error"> fas fa-sign-out-alt </v-icon>
          </v-list-item-icon>
          <v-list-item-content>
            <v-list-item-title class="error--text text-subtitle-1">
              Logout
            </v-list-item-title>
          </v-list-item-content>
        </v-list-item>
      </v-list>
    </v-navigation-drawer>

    <!-- Right Side Panel (for modals/drawers) -->
    <p-side-bar />

    <!-- Main Content Area -->
    <v-main class="main-content">
      <v-container fluid class="pa-6">
        <!-- Offline Connection Alert -->
        <v-alert
          v-if="$nuxt.isOffline"
          type="warning"
          dense
          class="mb-4"
          icon="mdi-wifi-strength-alert-outline"
        >
          Unable to verify your internet connection. Some features may be
          unavailable.
        </v-alert>

        <!-- Global App Components -->
        <p-loading />
        <popup />
        <w-notify />
        <p-alert />

        <!-- Idle Timer (disabled) -->
        <v-idle
          v-if="false"
          :reminders="[10]"
          :duration="10"
          @idle="onidle"
          @remind="onremind"
        />

        <!-- Page Content -->
        <v-slide-y-transition mode="out-in">
          <keep-alive>
            <nuxt />
          </keep-alive>
        </v-slide-y-transition>
      </v-container>
    </v-main>

    <!-- Bottom Footer -->
    <!-- <v-footer app color="white" class="footer-bar">
      <v-container class="py-2">
        <div class="d-flex justify-space-between align-center text-caption grey--text">
          <span>&copy; {{ currentYear }} Aureavan Bank. All rights reserved.</span>
          <span class="d-none d-sm-inline">Secure Banking Platform</span>
        </div>
      </v-container>
    </v-footer> -->
  </v-app>
</template>

<script>
import { mapGetters, mapMutations, mapActions } from "vuex";
import PAlert from "~/components/other/pAlert.vue";
import Popup from "~/components/other/popup.vue";
import PLoading from "~/components/other/pLoading.vue";
import PSideBar from "~/components/other/pSideBar.vue";
import wNotify from "~/components/other/wNotify.vue";
import DashboardHeader from "~/components/layout/DashboardHeader.vue";

export default {
  components: {
    PAlert,
    PLoading,
    PSideBar,
    Popup,
    wNotify,
    DashboardHeader,
  },
  data: () => ({
    drawer: true,
    mini: true,
  }),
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
        // { src: "//code.tidio.co/fgkcfomktgvxw8pxxyuel23pahxsx2ae.js"},
        // {
        //   src: "https://static.elfsight.com/platform/platform.js",
        // },
      ],
    };
  },

  computed: {
    ...mapGetters({
      user: "authentication/getUser",
      activePage: "controller/getActivePage",
      getUserNotification: "admin/getUserNotification",
    }),

    userName() {
      return this.user && this.user.name
        ? this.user.name.split(" ")[0]
        : "User";
    },

    userAvatar() {
      return this.user && this.user.avatar ? this.user.avatar : null;
    },

    notificationCount() {
      if (!this.getUserNotification || !this.user) return 0;

      const notifications = this.getUserNotification(this.user.userID) || [];
      return notifications.filter((el) => {
        if (!el.to) return false;
        const userNotif = el.to.find(
          (n) => String(n.user && n.user.userID) === String(this.user.userID)
        );
        return userNotif && !userNotif.open;
      }).length;
    },

    currentYear() {
      return new Date().getFullYear();
    },

    sideLinks() {
      return [
        {
          name: "Dashboard",
          route: "/dashboard/home",
          icon: "mdi-home-variant",
        },
        {
          name: "Account",
          route: "/dashboard/account",
          icon: "mdi-account-outline",
        },
        {
          name: "Online Deposit",
          route: "/dashboard/deposit",
          icon: "mdi-cash-plus",
        },
        {
          name: "Transfer",
          route: "/dashboard/transfer",
          icon: "mdi-swap-horizontal",
        },
        {
          name: "Crypto Withdrawal",
          route: "/dashboard/withdraw",
          icon: "mdi-currency-usd",
        },
        {
          name: "Loan",
          route: "/dashboard/loan",
          icon: "mdi-hand-coin",
        },
      ];
    },
  },
  created() {
    window.scrollTo(0, 0);
    this.$store.dispatch("authentication/handleAuth");
    // this.$store.dispatch("controller/initApp");
    if (this.$vuetify.breakpoint.xsOnly) {
      this.drawer = false;
    }
  },

  methods: {
    ...mapMutations({ setActivePage: "controller/setActivePage" }),
    ...mapActions({ initAlert: "controller/initAlert" }),

    toggleDrawer() {
      if (this.$vuetify.breakpoint.mobile) {
        this.drawer = !this.drawer;
      } else {
        this.mini = !this.mini;
      }
    },

    switchPage(page) {
      this.setActivePage(page);
    },

    logout() {
      this.$store.dispatch("authentication/logoutUser");
    },

    handleSearch(query) {
      // Emit to child pages or handle global search
      console.log("Search query:", query);
    },

    onidle() {
      this.initAlert({
        is: true,
        type: "info",
        timer: 0,
        message: "You have been logged out due to inactivity",
      });
    },

    onremind(time) {
      // Optional: show inactivity warning
      console.log("Inactivity reminder:", time);
    },
  },
};
</script>

<style scoped>
.app-layout {
  background-color: #f5f7fa;
}

.main-content {
  padding-top: 64px;
  padding-bottom: 48px;
  min-height: 100vh;
  background-color: #f5f7fa;
}

.footer-bar {
  border-top: 1px solid #e0e0e0;
  box-shadow: 0 -1px 3px rgba(0, 0, 0, 0.04);
}

/* Responsive adjustments */
@media only screen and (max-width: 600px) {
  .main-content {
    padding: 16px;
  }
}
</style>
