<template>
  <v-carousel
    height="100vh"
    cycle
    continuous
    :next-icon="false"
    :prev-icon="false"
    hide-delimiter-background
    hide-delimiters
    class="hero-carousel"
  >
    <v-carousel-item
      v-for="(item, i) in items"
      :key="i"
    >
      <div :class="`hero-slide hero-slide-${i + 1}`" class="hero-slide-wrapper">
        <v-container class="fill-height">
          <v-row align="center" justify="center" class="fill-height">
            <v-col cols="12" md="10" lg="8">
              <div class="text-center px-4">
                <!-- Badge -->
                <div class="d-inline-flex mb-4">
                  <span class="hero-badge">
                    {{ item.subtitle }}
                  </span>
                </div>

                <!-- Title -->
                <h1 class="hero-title white--text mb-4" v-html="item.title"></h1>

                <!-- Description -->
                <p class="hero-description white--text mb-8">
                  {{ item.description }}
                </p>

                <!-- CTA Buttons -->
                <div class="d-flex flex-column flex-sm-row justify-center align-center" style="gap: 12px;">
                  <v-btn
                    to="/register"
                    x-large
                    color="secondary"
                    class="white--text text-lg-body-1 text-subtitle-1 px-8 hero-btn"
                    depressed
                    rounded
                  >
                    Open Account
                    <v-icon right>mdi-arrow-right</v-icon>
                  </v-btn>
                  <v-btn
                    to="/contact"
                    x-large
                    rounded
                    color="transparent"
                    class="px-8 hero-btn-outline white--text text-lg-body-1 text-subtitle-1"
                    depressed
                  >
                    Talk to Us
                  </v-btn>
                </div>
              </div>
            </v-col>
          </v-row>
        </v-container>
      </div>
    </v-carousel-item>
  </v-carousel>
</template>

<script>
export default {
  data: () => ({
    items: [
      {
        subtitle: "Our Online Banking",
        title: `Get <span class="accent--text">Connected</span>`,
        description: `Online Banking is part of the broader context for the move to
                  online Banking, where Banking services are delivered over the
                  internet. The shift from traditional to digital Banking has
                  been gradual and remains ongoing, and is constituted by
                  differing degrees of Banking service digitization.`,
      },
      {
        subtitle: "Innovation Objectives",
        title: `Be <span class="accent--text">Innovative</span> Now`,
        description: `Innovation objectives are goals to improve things by an order of magnitude. Innovation typically requires experimentation, risk taking and creativity. As such, innovation objectives may involve greater levels of uncertainty than a typical business objective that aims for predictable and quickly obtainable improvements.`,
      },
      {
        subtitle: "Buy Forex With Us",
        title: `FX <span class="accent--text">Market</span> `,
        description: `The foreign exchange market is a global decentralized or over-the-counter market for the trading of currencies. This market determines the foreign exchange rate. It includes all aspects of buying, selling and exchanging currencies at current or determined prices.`,
      },
    ],
  }),
};
</script>

<style scoped>
.hero-carousel {
  background: #062455;
}

.hero-slide-wrapper {
  height: 100vh;
  position: relative;
}

.hero-slide-1 {
  background: linear-gradient(135deg, rgba(6, 36, 85, 0.88) 0%, rgba(0, 0, 0, 0.65) 100%),
    url('/bg/22.jpg');
  background-size: cover;
  background-position: center;
}

.hero-slide-2 {
  background: linear-gradient(135deg, rgba(6, 36, 85, 0.88) 0%, rgba(0, 0, 0, 0.65) 100%),
    url('/bg/28.jpg');
  background-size: cover;
  background-position: center;
}

.hero-slide-3 {
  background: linear-gradient(135deg, rgba(6, 36, 85, 0.88) 0%, rgba(0, 0, 0, 0.65) 100%),
    url('/bg/coin.png');
  background-size: cover;
  background-position: center;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  padding: 8px 20px;
  background: rgba(255, 255, 255, 0.15);
  border: 1px solid rgba(255, 255, 255, 0.25);
  border-radius: 50px;
  font-size: 0.85rem;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  color: #fff;
  backdrop-filter: blur(10px);
}

.hero-title {
  font-size: 3rem;
  line-height: 1.1;
  font-weight: 700;
  letter-spacing: -1px;
}

@media (min-width: 600px) {
  .hero-title {
    font-size: 3.8rem;
  }
}

@media (min-width: 960px) {
  .hero-title {
    font-size: 4.5rem;
  }
}

.hero-description {
  font-size: 1.05rem;
  max-width: 620px;
  margin: 0 auto;
  opacity: 0.9;
  line-height: 1.6;
}

.hero-btn {
  font-weight: 600;
  letter-spacing: 0.5px;
  box-shadow: 0 4px 14px rgba(35, 149, 255, 0.3);
}

.hero-btn-outline {
  border-width: 2px;
  font-weight: 500;
}
</style>
