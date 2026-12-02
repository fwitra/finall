<template>
  <v-container fluid class="admin-users-page pa-4 pa-md-6">
    <v-row justify="center" class="ma-0">
      <!-- Stats -->
      <v-col cols="12" md="10" class="pa-0 mb-5">
        <div class="stats-row">
          <div class="stat-card dark">
            <div class="stat-icon">
              <v-icon color="#2395ff" size="22">mdi-account-multiple</v-icon>
            </div>
            <div>
              <div class="stat-value">{{ totalUsers }}</div>
              <div class="stat-label">Total Users</div>
            </div>
          </div>

          <div class="stat-card dark">
            <div class="stat-icon stat-icon--success">
              <v-icon color="#22c55e" size="22">mdi-check-circle</v-icon>
            </div>
            <div>
              <div class="stat-value">{{ verifiedCount }}</div>
              <div class="stat-label">Verified</div>
            </div>
          </div>

          <div class="stat-card dark">
            <div class="stat-icon stat-icon--warning">
              <v-icon color="#f59e0b" size="22">mdi-clock-outline</v-icon>
            </div>
            <div>
              <div class="stat-value">{{ pendingCount }}</div>
              <div class="stat-label">Pending</div>
            </div>
          </div>
        </div>
      </v-col>

      <!-- Table -->
      <v-col cols="12" md="10" class="pa-0">
        <v-card class="table-card dark" dark flat>
          <div class="table-toolbar">
            <div class="d-flex align-center">
              <h2 class="table-title">Users</h2>
              <v-chip small label outlined color="secondary" class="ml-3">
                {{ totalUsers }}
              </v-chip>
            </div>

            <v-text-field
              v-model="search"
              dense
              solo
              flat
              hide-details
              prepend-inner-icon="mdi-magnify"
              placeholder="Search by name or email..."
              class="table-search"
            />
          </div>

          <v-data-table
            dark
            class="admin-table"
            :headers="headers"
            :items="users"
            :search="search"
            :loading="loading.users"
            loading-text="Loading users..."
            sort-by="joinDate"
            sort-desc
            :items-per-page="10"
          >
            <template #item.name="{ item }">
              <div class="user-cell">
                <v-avatar size="36" class="user-avatar mr-3">
                  <span class="avatar-initials">
                    {{ getInitials(item.name) }}
                  </span>
                </v-avatar>
                <div class="min-width-0">
                  <div class="user-name text-truncate">
                    {{ item.name || '—' }}
                  </div>
                  <div class="user-email text-truncate d-md-none">
                    {{ item.email || '—' }}
                  </div>
                </div>
              </div>
            </template>

            <template #item.email="{ item }">
              <span class="cell-text">{{ item.email || '—' }}</span>
            </template>

            <template #item.joinDate="{ item }">
              <span class="cell-text muted">
                {{ formatDate(item.joinDate) }}
              </span>
            </template>

            <template #item.status="{ item }">
              <v-chip
                small
                label
                :color="isVerified(item) ? 'success' : 'warning'"
                text-color="white"
                class="status-chip"
              >
                {{ isVerified(item) ? 'Verified' : 'Pending' }}
              </v-chip>
            </template>

            <template #item.actions="{ item }">
              <v-btn
                small
                depressed
                color="secondary"
                class="view-btn dark--text"
                @click="viewUser(item)"
              >
                View
                <v-icon right size="16">mdi-arrow-right</v-icon>
              </v-btn>
            </template>

            <template #no-data>
              <div class="empty-state py-10">
                <v-icon size="48" color="#475569">mdi-account-off-outline</v-icon>
                <p class="empty-text mt-3 mb-0">No users found</p>
              </div>
            </template>
          </v-data-table>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
import { mapGetters } from 'vuex';

export default {
  name: 'AdminUsersPage',
  layout: 'admin',

  data: () => ({
    search: '',
    headers: [
      { text: 'User', value: 'name', sortable: true },
      { text: 'Email', value: 'email' },
      { text: 'Joined', value: 'joinDate' },
      { text: 'Status', value: 'status', sortable: false },
      { text: 'Actions', value: 'actions', sortable: false, align: 'end' },
    ],
  }),

  computed: {
    ...mapGetters({
      loading: 'admin/getLoading',
      state: 'admin/getState',
    }),

    users() {
      return this.state('users') || [];
    },

    totalUsers() {
      return this.users.length;
    },

    verifiedCount() {
      return this.users.filter((u) => this.isVerified(u)).length;
    },

    pendingCount() {
      return this.totalUsers - this.verifiedCount;
    },
  },

  methods: {
    isVerified(user) {
      return Boolean(user?.account?.status);
    },

    getInitials(name) {
      if (!name) return '?';
      const parts = String(name).trim().split(/\s+/);
      if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
      return (
        parts[0].charAt(0) + parts[parts.length - 1].charAt(0)
      ).toUpperCase();
    },

    formatDate(value) {
      if (!value) return '—';
      try {
        return new Date(value).toLocaleDateString(undefined, {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
        });
      } catch {
        return value;
      }
    },

    viewUser(user) {
      if (!user?.userID) return;
      this.$router.push(`/admin/user/${user.userID}`);
    },
  },
};
</script>

<style scoped>
.admin-users-page {
  min-height: 100%;
}

.min-width-0 {
  min-width: 0;
}

/* Stats */
.stats-row {
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
}

@media (min-width: 600px) {
  .stats-row {
    grid-template-columns: repeat(3, 1fr);
  }
}

.stat-card {
  background: #1a1d24;
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 14px;
  padding: 18px 20px;
  display: flex;
  align-items: center;
  gap: 14px;
}

.stat-icon {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: rgba(35, 149, 255, 0.12);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.stat-icon--success {
  background: rgba(34, 197, 94, 0.12);
}

.stat-icon--warning {
  background: rgba(245, 158, 11, 0.12);
}

.stat-value {
  font-size: 1.35rem;
  font-weight: 700;
  color: white;
  line-height: 1.2;
  letter-spacing: -0.3px;
}

.stat-label {
  font-size: 0.8rem;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.5);
  margin-top: 2px;
}

/* Table card */
.table-card {
  background: #020D1F !important;
  border-radius: 16px !important;
  border: 1px solid rgba(255, 255, 255, 0.06);
  overflow: hidden;
}

.table-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  padding: 18px 20px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
}

.table-title {
  font-size: 1rem;
  font-weight: 700;
  color: white;
  margin: 0;
  letter-spacing: 0.2px;
}

.table-search {
  max-width: 280px;
  min-width: 200px;
}

.table-search >>> .v-input__slot {
  background: rgba(255, 255, 255, 0.05) !important;
  border-radius: 10px !important;
  min-height: 40px !important;
  border: 1px solid rgba(255, 255, 255, 0.06);
}

.table-search >>> .v-input__slot:focus-within {
  border-color: rgba(35, 149, 255, 0.5);
}

/* Table */
.admin-table {
  background: transparent !important;
}

.user-cell {
  display: flex;
  align-items: center;
  padding: 4px 0;
}

.user-avatar {
  background: linear-gradient(135deg, #062455, #2395ff) !important;
  flex-shrink: 0;
}

.avatar-initials {
  font-size: 0.75rem;
  font-weight: 700;
  color: white;
  letter-spacing: 0.3px;
}

.user-name {
  font-size: 0.9rem;
  font-weight: 600;
  color: white;
  line-height: 1.3;
}

.user-email {
  font-size: 0.75rem;
  color: rgba(255, 255, 255, 0.45);
  margin-top: 1px;
}

.cell-text {
  font-size: 0.875rem;
  color: rgba(255, 255, 255, 0.85);
}

.cell-text.muted {
  color: rgba(255, 255, 255, 0.5);
}

.status-chip {
  font-weight: 600 !important;
  letter-spacing: 0.2px;
  border-radius: 20px !important;
  height: 24px !important;
}

.view-btn {
  text-transform: none !important;
  font-weight: 600 !important;
  border-radius: 8px !important;
  letter-spacing: 0.1px;
}

.empty-state {
  text-align: center;
}

.empty-text {
  color: rgba(255, 255, 255, 0.45);
  font-size: 0.9rem;
}
</style>