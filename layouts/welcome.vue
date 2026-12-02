<template>
  <v-app class="relative">
    <v-main class="openSans dark">
      <v-card v-if="$nuxt.isOffline" tile flat color="secondary">
        <v-card-text class="py-1">
          <v-icon color="white" size="36" left>
            mdi-wifi-strength-alert-outline
          </v-icon>
          Unable to verify your Internet connection
        </v-card-text>
      </v-card>
      <v-slide-y-transition mode="out-in">
        <keep-alive>
          <nuxt />
        </keep-alive>
      </v-slide-y-transition>

      <!-- <div class="elfsight-app-6999e2f6-756f-4bcd-8cbc-270431f20ec3"></div> -->
      <p-alert />
    </v-main>
  </v-app>
</template>

<script>
import PAlert from "~/components/other/pAlert.vue";
export default {
  components: { PAlert },
  async created() {
    // await this.$store.dispatch("controller/runApp");
    // await this.$store.dispatch("controller/initCurrency");
  },
  head() {
    return {
      title: "Welcome",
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
      ],

      script: [
        // { src: "https://static.elfsight.com/platform/platform.js" }
      ],
    };
  },
};
</script>

<style></style>
