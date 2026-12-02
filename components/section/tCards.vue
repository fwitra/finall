<template>
  <v-row no-gutters justify="center" class="feature-cards">
    <v-col
      v-for="(item, i) in features"
      :key="i"
      :data-aos-delay="item.delay"
      data-aos="fade-up"
      data-aos-once="true"
      cols="12"
      sm="6"
      md="3"
    >
      <v-card
        class="feature-card"
        flat
        hover
        :style="{ '--accent-color': item.color }"
      >
        <v-card-text class="pa-8 text-center d-flex flex-column align-center">
          <!-- Icon Circle -->
          <div class="feature-icon-wrapper mb-5">
            <v-icon :color="item.color" size="42">{{ item.icon }}</v-icon>
          </div>

          <!-- Title -->
          <h3 class="text-h6 font-weight-bold mb-3 primary--text">
            {{ item.title }}
          </h3>

          <!-- Description -->
          <p class="text-body-2 grey--text text--darken-1 mb-0" style="line-height: 1.6">
            {{ item.description }}
          </p>
        </v-card-text>
      </v-card>
    </v-col>
  </v-row>
</template>

<script>
export default {
  data: () => ({
    features: [
      {
        delay: 500,
        icon: "mdi-piggy-bank-outline",
        title: "Transparency",
        color: "accent",
        description:
          "In every business transparency is a top priority. We are just that to start with",
      },
      {
        delay: 600,
        icon: "mdi-memory",
        title: "Fully Encrypted",
        color: "primary",
        description:
          "We use modern encryption tools to protect client data end-to-end. Remin protected",
      },
      {
        delay: 700,
        icon: "mdi-wallet-outline",
        title: "Instant Withdrawals",
        color: "accent",
        description:
          "Make deposits, recieve money and instanly withdraw to your local bank account",
      },
      {
        delay: 800,
        icon: "mdi-shield-lock-outline",
        title: "Safe and Secure",
        color: "primary",
        description:
          "Stay safe and fly banking with us. We are protected from DDos and data breaches",
      },
    ],
  }),
};
</script>

<style scoped>
.feature-cards {
  margin-top: -24px;
}

.feature-card {
  border-radius: 16px;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  border: 1px solid #f0f0f0;
  background: white;
  height: 100%;
}

.feature-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1);
  border-color: #e0e7ff;
}

.feature-icon-wrapper {
  width: 78px;
  height: 78px;
  border-radius: 50%;
  background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.3s ease;
}

.feature-card:hover .feature-icon-wrapper {
  transform: scale(1.05);
}
</style>