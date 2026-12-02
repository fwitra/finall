<template>
  <div class="investment-plan-card" @click="$router.push(data.to)">
    <div class="plan-header">
      <span class="plan-name">{{ data.title }}</span>
      <v-chip small label color="secondary" text-color="white">{{ data.days || 7 }} days</v-chip>
    </div>
    <div class="plan-price">
      {{ data.price | currency }}
    </div>
    <div class="plan-min">Minimum Investment</div>
    <div class="plan-action">
      <span>Purchase Plan</span>
      <v-icon small>mdi-arrow-right</v-icon>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    data: {
      type: Object,
      default: () => ({
        to: "",
        title: "",
        price: 0,
      }),
    },
  },
  filters: {
    currency(val) {
      if (val) {
        return val.toLocaleString("en-US", {
          style: "currency",
          code: "US",
          currency: "USD",
        });
      } else {
      }
    },
  },
};
</script>

<style></style>
