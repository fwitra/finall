<template>
  <v-navigation-drawer
    v-model="internalDrawer"
    :mini-variant.sync="internalMini"
    app
    width="260"
    mobile-breakpoint="960"
    class="sidebar"
    :class="{ 'sidebar--mini': internalMini }"
  >
    <!-- Logo Header -->
    <div class="sidebar-header">
      <div class="logo-wrapper">
        <v-img
          :src="logoSrc"
          contain
          height="40"
          :max-width="internalMini ? 36 : 130"
          class="logo"
          alt="Logo"
        />
      </div>

      <v-btn
        v-if="!internalMini"
        icon
        small
        class="collapse-btn"
        aria-label="Collapse sidebar"
        @click.stop="internalMini = true"
      >
        <v-icon color="rgba(255,255,255,0.8)" size="20">
          mdi-chevron-left
        </v-icon>
      </v-btn>
    </div>

    <div class="sidebar-divider mx-4" />

    <!-- Navigation -->
    <v-list nav dense class="sidebar-nav pt-3">
      <v-list-item
        v-for="link in sideLinks"
        :key="link.name"
        :to="link.route"
        exact
        link
        class="nav-item mx-2 mb-1"
        active-class="nav-item--active"
        @click="$emit('switch-page', link.name)"
      >
        <v-list-item-icon class="nav-icon mr-0 mr-md-3">
          <v-icon size="20">{{ link.icon }}</v-icon>
        </v-list-item-icon>

        <v-list-item-content v-if="!internalMini">
          <v-list-item-title class="nav-title">
            {{ link.name }}
          </v-list-item-title>
        </v-list-item-content>
      </v-list-item>
    </v-list>

    <v-spacer />

    <!-- Footer -->
    <div class="sidebar-footer">
      <div class="sidebar-divider mx-4 mb-3" />

      <v-list-item
        class="nav-item nav-item--logout mx-2"
        @click="$emit('logout')"
      >
        <v-list-item-icon class="nav-icon mr-0 mr-md-3">
          <v-icon size="20" color="#f87171">mdi-logout</v-icon>
        </v-list-item-icon>

        <v-list-item-content v-if="!internalMini">
          <v-list-item-title class="nav-title nav-title--danger">
            Logout
          </v-list-item-title>
        </v-list-item-content>
      </v-list-item>
    </div>
  </v-navigation-drawer>
</template>

<script>
export default {
  name: 'AppSidebar',

  props: {
    drawer: {
      type: Boolean,
      default: true,
    },
    mini: {
      type: Boolean,
      default: false,
    },
    sideLinks: {
      type: Array,
      required: true,
    },
    logoSrc: {
      type: String,
      default: '/logo4.svg',
    },
  },

  computed: {
    internalDrawer: {
      get() {
        return this.drawer;
      },
      set(value) {
        this.$emit('update:drawer', value);
      },
    },
    internalMini: {
      get() {
        return this.mini;
      },
      set(value) {
        this.$emit('update:mini', value);
      },
    },
  },
};
</script>

<style scoped>
.sidebar {
  background: linear-gradient(180deg, #062455 0%, #0a3a7a 55%, #0d4aa8 100%) ;
  background: linear-gradient(145deg, #062455 0%, #0a3d8f 48%, #0d4aa8 100%) !important;
  border-right: none !important;
  display: flex;
  flex-direction: column;
}

/* Header */
.sidebar-header {
  min-height: 64px;
  padding: 12px 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.logo-wrapper {
  display: flex;
  align-items: center;
  overflow: hidden;
}

.logo {
  transition: max-width 0.22s ease;
}

.collapse-btn {
  flex-shrink: 0;
  transition: background-color 0.15s ease;
}

.collapse-btn:hover {
  background-color: rgba(255, 255, 255, 0.1) !important;
}

/* Divider */
.sidebar-divider {
  height: 1px;
  background: rgba(255, 255, 255, 0.12);
  border: none;
}

/* Navigation */
.sidebar-nav {
  flex: 1;
  padding-left: 0;
  padding-right: 0;
}

.nav-item {
  min-height: 44px !important;
  border-radius: 10px !important;
  color: rgba(255, 255, 255, 0.7) !important;
  transition: background-color 0.18s ease, color 0.18s ease;
}

.nav-item:hover {
  background-color: rgba(255, 255, 255, 0.1) !important;
  color: white !important;
}

.nav-item--active {
  background-color: rgba(255, 255, 255, 0.16) !important;
  color: white !important;
  font-weight: 600;
  box-shadow: inset 3px 0 0 #2395ff;
}

.nav-icon {
  justify-content: center;
  min-width: 40px !important;
}

.nav-title {
  font-size: 0.875rem !important;
  font-weight: 500 !important;
  letter-spacing: 0.15px;
}

.nav-title--danger {
  color: #f87171 !important;
  font-weight: 600 !important;
}

.nav-item--logout:hover {
  background-color: rgba(239, 68, 68, 0.12) !important;
}

/* Footer */
.sidebar-footer {
  padding: 8px 0 16px;
  margin-top: auto;
}

/* Mini variant adjustments */
.sidebar--mini .nav-item {
  justify-content: center;
  padding-left: 0 !important;
  padding-right: 0 !important;
}

.sidebar--mini .nav-icon {
  margin-right: 0 !important;
}

.sidebar--mini .sidebar-header {
  justify-content: center;
  padding-left: 8px;
  padding-right: 8px;
}
</style>