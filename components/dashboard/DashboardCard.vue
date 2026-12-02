<template>
  <v-card
    class="dashboard-card"
    :class="{ 'dashboard-card--elevated': elevated, 'dashboard-card--glass': glass }"
    :flat="!elevated && !glass"
    :outlined="outlined"
    :to="to"
    :ripple="!!to"
    rounded="xl"
  >
    <div v-if="gradient" class="dashboard-card__gradient" :style="gradientStyle"></div>
    
    <v-card-title v-if="title" class="dashboard-card__title">
      <div class="d-flex align-center justify-space-between w-100">
        <span class="text-h6 font-weight-bold">{{ title }}</span>
        <slot name="header-action" />
      </div>
    </v-card-title>

    <v-card-text :class="paddingClass">
      <slot />
    </v-card-text>

    <v-card-actions v-if="$slots.actions" class="dashboard-card__actions">
      <slot name="actions" />
    </v-card-actions>
  </v-card>
</template>

<script>
export default {
  name: 'DashboardCard',
  props: {
    title: { type: String, default: '' },
    elevated: { type: Boolean, default: false },
    glass: { type: Boolean, default: false },
    outlined: { type: Boolean, default: false },
    to: { type: [String, Object], default: null },
    padding: { type: String, default: 'pa-6' },
    gradient: { type: Boolean, default: false },
    gradientColors: { 
      type: Array, 
      default: () => ['#062455', '#0a2f6b'] 
    }
  },
  computed: {
    paddingClass() {
      return this.padding;
    },
    gradientStyle() {
      return {
        background: `linear-gradient(135deg, ${this.gradientColors[0]} 0%, ${this.gradientColors[1]} 100%)`
      };
    }
  }
};
</script>

<style scoped>
.dashboard-card {
  position: relative;
  overflow: hidden;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  border-radius: 16px !important;
  background: #ffffff;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06), 
              0 1px 2px rgba(0, 0, 0, 0.04);
}

.dashboard-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.08), 
              0 4px 6px -4px rgba(0, 0, 0, 0.08);
}

.dashboard-card--elevated {
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 
              0 2px 4px -2px rgba(0, 0, 0, 0.1);
}

.dashboard-card--glass {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.dashboard-card__gradient {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 0;
  opacity: 0.95;
}

.dashboard-card__title {
  position: relative;
  z-index: 1;
  padding: 20px 24px 8px;
  color: #062455;
  font-family: 'DM Sans', sans-serif;
}

.dashboard-card__actions {
  padding: 8px 24px 20px;
  position: relative;
  z-index: 1;
}

.w-100 {
  width: 100%;
}
</style>
