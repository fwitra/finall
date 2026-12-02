<template>
  <v-app-bar
    fixed
    flat
    app
    color="white"
    class="app-bar"
    height="64"
  >
    <v-container fluid class="pa-0 fill-height">
      <v-row justify="center" align="center" class="ma-0 fill-height" no-gutters>
        <v-col cols="12" md="11" class="d-flex align-center justify-space-between px-3 px-md-4">
          <!-- Left: Menu + Page Title -->
          <div class="d-flex align-center">
            <v-btn
              icon
              class="menu-btn mr-2 mr-md-3"
              aria-label="Toggle navigation"
              @click.stop="$emit('toggle-drawer')"
            >
              <v-icon color="#64748b">mdi-menu</v-icon>
            </v-btn>

            <div class="page-info d-none d-sm-flex flex-column">
              <span class="page-title">
                {{ activePage }}
              </span>
              <span class="page-subtitle">
                Welcome back, {{ userName }}
              </span>
            </div>

            <!-- Mobile title only -->
            <span class="page-title d-sm-none">
              {{ activePage }}
            </span>
          </div>

          <!-- Right: Actions -->
          <div class="d-flex align-center">
            <!-- Search -->
            <v-text-field
              v-if="showSearch"
              v-model="searchQuery"
              dense
              flat
              solo
              hide-details
              placeholder="Search transactions..."
              prepend-inner-icon="mdi-magnify"
              class="search-field d-none d-md-block mr-3"
              @keyup.enter="handleSearch"
            />

            <!-- Notifications -->
            <v-btn
              icon
              class="action-btn mx-1"
              to="/dashboard/notifications"
              aria-label="Notifications"
              @click="$emit('switch-page', 'Notifications')"
            >
              <v-badge
                v-if="notificationCount > 0"
                :content="badgeContent"
                color="error"
                overlap
                bordered
              >
                <v-icon color="#64748b">mdi-bell-outline</v-icon>
              </v-badge>
              <v-icon v-else color="#64748b">mdi-bell-outline</v-icon>
            </v-btn>

            <!-- User Menu -->
            <v-menu
              offset-y
              left
              min-width="200"
              content-class="user-menu-content"
            >
              <template #activator="{ on, attrs }">
                <v-btn
                  v-bind="attrs"
                  v-on="on"
                  text
                  class="user-menu-btn ml-1 ml-sm-2"
                >
                  <v-avatar size="34" class="user-avatar mr-0 mr-sm-2">
                    <v-img
                      v-if="userAvatar"
                      :src="userAvatar"
                      alt="User avatar"
                    />
                    <v-icon v-else color="#64748b" size="28">
                      mdi-account-circle
                    </v-icon>
                  </v-avatar>

                  <span class="user-name d-none d-sm-inline">
                    {{ userName }}
                  </span>

                  <v-icon small class="ml-1" color="#94a3b8">
                    mdi-chevron-down
                  </v-icon>
                </v-btn>
              </template>

              <v-list dense nav class="user-menu-list py-2">
                <v-list-item
                  to="/dashboard/account"
                  class="menu-item"
                  @click="$emit('switch-page', 'Account')"
                >
                  <v-list-item-icon class="mr-3 my-auto">
                    <v-icon size="20" color="#64748b">mdi-account-outline</v-icon>
                  </v-list-item-icon>
                  <v-list-item-title class="menu-item-title">
                    Account Settings
                  </v-list-item-title>
                </v-list-item>

                <v-divider class="my-2" />

                <v-list-item
                  class="menu-item menu-item--danger"
                  @click="$emit('logout')"
                >
                  <v-list-item-icon class="mr-3 my-auto">
                    <v-icon size="20" color="#ef4444">mdi-logout</v-icon>
                  </v-list-item-icon>
                  <v-list-item-title class="menu-item-title error--text">
                    Logout
                  </v-list-item-title>
                </v-list-item>
              </v-list>
            </v-menu>
          </div>
        </v-col>
      </v-row>
    </v-container>
  </v-app-bar>
</template>

<script>
export default {
  name: 'AppBar',

  props: {
    activePage: {
      type: String,
      default: 'Dashboard',
    },
    userName: {
      type: String,
      default: 'User',
    },
    userAvatar: {
      type: String,
      default: '',
    },
    notificationCount: {
      type: Number,
      default: 0,
    },
    showSearch: {
      type: Boolean,
      default: false,
    },
  },

  data() {
    return {
      searchQuery: '',
    };
  },

  computed: {
    badgeContent() {
      return this.notificationCount > 99 ? '99+' : this.notificationCount;
    },
  },

  methods: {
    handleSearch() {
      if (this.searchQuery.trim()) {
        this.$emit('search', this.searchQuery.trim());
      }
    },
  },
};
</script>

<style scoped>
.app-bar {
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04) !important;
  border-bottom: 1px solid #f1f5f9 !important;
  z-index: 5;
}

/* Menu button */
.menu-btn {
  transition: background-color 0.15s ease;
}

.menu-btn:hover {
  background-color: #f1f5f9 !important;
}

/* Page title area */
.page-title {
  font-size: 1.05rem;
  font-weight: 700;
  color: #062455;
  line-height: 1.25;
  letter-spacing: -0.2px;
}

.page-subtitle {
  font-size: 0.75rem;
  color: #94a3b8;
  line-height: 1.2;
  margin-top: 1px;
}

/* Search field */
.search-field {
  max-width: 260px;
}

.search-field >>> .v-input__slot {
  box-shadow: none !important;
  background-color: #f8fafc !important;
  border: 1px solid #e2e8f0 !important;
  border-radius: 10px !important;
  min-height: 38px !important;
  transition: border-color 0.15s ease, background-color 0.15s ease;
}

.search-field >>> .v-input__slot:hover {
  border-color: #cbd5e1 !important;
  background-color: #f1f5f9 !important;
}

.search-field >>> .v-input__slot:focus-within {
  border-color: #2395ff !important;
  background-color: white !important;
}

.search-field >>> input {
  font-size: 0.875rem !important;
}

/* Action buttons */
.action-btn {
  transition: background-color 0.15s ease;
}

.action-btn:hover {
  background-color: #f1f5f9 !important;
}

/* User menu button */
.user-menu-btn {
  text-transform: none !important;
  letter-spacing: 0 !important;
  height: 40px !important;
  padding: 0 8px !important;
  border-radius: 10px !important;
  transition: background-color 0.15s ease;
}

.user-menu-btn:hover {
  background-color: #f1f5f9 !important;
}

.user-avatar {
  background: #f1f5f9;
  border: 1.5px solid #e2e8f0;
}

.user-name {
  font-size: 0.875rem;
  font-weight: 600;
  color: #1e293b;
  max-width: 120px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* Dropdown menu */
.user-menu-content {
  border-radius: 12px !important;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1) !important;
  border: 1px solid #f1f5f9;
  overflow: hidden;
}

.user-menu-list {
  background: white;
}

.menu-item {
  min-height: 42px !important;
  border-radius: 8px !important;
  margin: 0 6px;
}

.menu-item-title {
  font-size: 0.875rem !important;
  font-weight: 500 !important;
  color: #334155;
}

.menu-item--danger .menu-item-title {
  color: #ef4444 !important;
}
</style>