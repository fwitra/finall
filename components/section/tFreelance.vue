<template>
  <v-row justify="center" class="freelance-section py-12 py-md-16 ma-0">
    <v-container>
      <v-row align="center">
        <!-- Left Content -->
        <v-col cols="12" md="6" class="pa-6 pa-md-8">
          <div class="pr-md-6">
            <div class="mb-2">
              <span class="section-label">FOR PROFESSIONALS</span>
            </div>
            <h2 class="text-h4 text-sm-h3 font-weight-bold mb-4">
              Freelancers, <span class="primary--text">entrepreneurs</span>, and sole traders
            </h2>
            <p class="text-body-1 grey--text text--darken-1 mb-6" style="max-width: 460px; line-height: 1.7">
              Do more than just bank. Access your account from multiple platforms, transfer funds, request quick loans, and manage your business finances with ease.
            </p>

            <div class="feature-list">
              <div v-for="(feature, idx) in features" :key="idx" class="feature-item d-flex align-center mb-3">
                <v-icon color="secondary" class="mr-3">mdi-check-circle</v-icon>
                <span class="text-body-2">{{ feature }}</span>
              </div>
            </div>

            <v-btn
              to="/register"
              color="secondary"
              class="mt-4 white--text px-8"
              rounded
              large
              depressed
            >
              Get Started
              <v-icon right>mdi-arrow-right</v-icon>
            </v-btn>
          </div>
        </v-col>

        <!-- Right Image -->
        <v-col cols="12" md="6" class="pa-4 pa-md-6">
          <v-card flat class="rounded-xl overflow-hidden" elevation="8">
            <v-img
              src="/bg/37.jpeg"
              height="420"
              cover
              class="rounded-xl"
            />
          </v-card>
        </v-col>
      </v-row>
    </v-container>
  </v-row>
</template>

<script>
export default {
  data() {
    return {
      features: [
        'Wire transfers and instant payments',
        'Full data privacy compliance',
        '100% transparent pricing',
        'No hidden fees or commitments',
        'Real-time spending overview',
        'Debit Mastercard included',
      ],
    };
  },
};
</script>

<style scoped>
.freelance-section {
  background: linear-gradient(180deg, #f8fafc 0%, #ffffff 100%);
}

.section-label {
  display: inline-block;
  font-size: 0.75rem;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: #2395ff;
  font-weight: 600;
  background: rgba(35, 149, 255, 0.1);
  padding: 4px 14px;
  border-radius: 20px;
}

.feature-item {
  transition: transform 0.2s ease;
}

.feature-item:hover {
  transform: translateX(4px);
}
</style>