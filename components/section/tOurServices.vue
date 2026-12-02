<template>
  <v-row justify="center" class="ma-0 py-14" style="background: #f8fafc">
    <v-col cols="12" md="10">
      <div class="text-center mb-10">
        <span class="service-label">WHAT WE OFFER</span>
        <h2 class="text-h4 text-sm-h3 font-weight-bold mt-3 mb-2">
          Take a look at <span class="primary--text">Our Services</span>
        </h2>
        <p class="text-body-1 grey--text text--darken-1" style="max-width: 520px; margin: 0 auto">
          Professional financial solutions tailored for individuals and businesses.
        </p>
      </div>

      <v-row>
        <v-col
          v-for="(item, i) in services"
          :key="i"
          cols="12"
          sm="6"
          md="4"
          data-aos="fade-up"
          :data-aos-delay="item.delay"
          data-aos-once="true"
        >
          <v-card
            class="service-card"
            flat
            hover
          >
            <v-card-text class="pa-6">
              <div class="service-icon mb-4">
                <v-icon :color="item.color" size="38">{{ item.icon }}</v-icon>
              </div>
              <h3 class="text-h6 font-weight-bold mb-2 primary--text">
                {{ item.title }}
              </h3>
              <p class="text-body-2 grey--text text--darken-1 mb-0" style="line-height: 1.6">
                {{ item.description }}
              </p>
            </v-card-text>
          </v-card>
        </v-col>
      </v-row>
    </v-col>
  </v-row>
</template>

<script>
import HomeCard from "~/components/section/homeCard.vue";

export default {
  components: { HomeCard },

  data: () => ({
    howItWorks: [
      {
        delay: 500,
        icon: "mdi-hand-coin",

        title: "Personal Loan",
        description:
          "Aureavan Bank makes installment loans at all of our full-service Bank locations, with friendly, helpful loan officers.",
      },
      {
        delay: 600,

        icon: "mdi-cash-fast",

        title: "Easy and fast answer",
        description: "Frequently Asked Questions - FAQs",
      },
      {
        delay: 700,
        icon: "mdi-account-network-off",
        title: "No additional papers",
        description:
          "Membership Home; Become a Member; Open a Savings, Checking, Residence and Non-Residence Account, (Sign up Required) Get Involved.",
      },
      {
        delay: 800,
        icon: "mdi-shield-lock",
        title: "Secure Financial services",
        description:
          "Whether you're facing retirement or looking to better understand certain investment ideas, we can help you address your most pressing money questions.",
      },
      {
        delay: 900,
        icon: "mdi-poll",
        title: "Good investments",
        description:
          "If you're not sure the best place to park your money for the long-term, we have 7 investment options that will put your money to work.",
      },
      {
        delay: 1000,
        icon: "mdi-arrange-send-to-back",
        title: "Accumulation goals",
        description:
          "Generally, the goal is to keep funds invested, reinvest income and capital gains, and have these compound for as long as possible.",
      },
    ],
  }),
};
</script>

<style></style>
