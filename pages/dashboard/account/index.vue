<template>
  <div class="account-page">
    <!-- Profile Header -->
    <div class="profile-header">
      <div class="profile-header-content">
        <div class="d-flex align-center">
          <div class="profile-avatar-wrapper">
            <v-avatar size="72" class="profile-avatar">
              <v-img src="/logo4.svg" contain />
            </v-avatar>
          </div>

          <div class="profile-info ml-4">
            <div class="d-flex align-center mb-1">
              <h2 class="text-h6 font-weight-bold profile-name mb-0">
                {{ user?.name || '—' }}
              </h2>

              <v-chip
                small
                label
                :color="isVerified ? 'success' : 'warning'"
                class="ml-3 profile-status"
                text-color="white"
              >
                <v-icon small left>
                  {{ isVerified ? 'mdi-check-circle' : 'mdi-clock-outline' }}
                </v-icon>
                {{ isVerified ? 'Verified' : 'Pending' }}
              </v-chip>
            </div>

            <div class="profile-meta">
              <span class="meta-label">Account No:</span>
              <span class="meta-value">
                {{ user?.account?.accNumber || '—' }}
              </span>
            </div>

            <div class="profile-meta">
              <span class="meta-label">Email:</span>
              <span class="meta-value">{{ user?.email || '—' }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Menu Sections -->
    <div class="account-sections pa-4">
      <v-row justify="center">
        <v-col cols="12" md="10" lg="8">
          <div
            v-for="(section, sIdx) in menuSections"
            :key="sIdx"
            class="menu-section mb-6"
          >
            <div class="section-title mb-3 px-1">
              <span
                class="text-caption font-weight-bold text-uppercase"
                style="color: #646a78; letter-spacing: 1px"
              >
                {{ section.title }}
              </span>
            </div>

            <div class="menu-card">
              <div
                v-for="(item, i) in section.items"
                :key="i"
                class="menu-item"
                :class="{
                  'menu-item--last': i === section.items.length - 1,
                  'menu-item--logout': item.isLogout,
                }"
                role="button"
                tabindex="0"
                @click="item.action"
                @keydown.enter="item.action"
                @keydown.space.prevent="item.action"
              >
                <div
                  class="menu-item-icon"
                  :class="{ 'menu-item-icon--danger': item.isLogout }"
                >
                  <v-icon
                    :color="item.isLogout ? '#EB5757' : '#062455'"
                    size="20"
                  >
                    {{ item.icon }}
                  </v-icon>
                </div>

                <div class="menu-item-content">
                  <span
                    class="menu-item-title"
                    :class="{ 'menu-item-title--danger': item.isLogout }"
                  >
                    {{ item.name }}
                  </span>
                  <span v-if="item.description" class="menu-item-desc">
                    {{ item.description }}
                  </span>
                </div>

                <v-icon color="grey" size="20">mdi-chevron-right</v-icon>
              </div>
            </div>
          </div>
        </v-col>
      </v-row>
    </div>
  </div>
</template>

<script>
import { mapGetters } from 'vuex';

export default {
  name: 'AccountPage',
  layout: 'dashboard',

  computed: {
    ...mapGetters({
      user: 'authentication/getUser',
    }),

    isVerified() {
      return Boolean(this.user?.account?.status);
    },

    menuSections() {
      return [
        {
          title: 'General',
          items: [
            {
              name: 'Profile Settings',
              description: 'Update your personal information',
              icon: 'mdi-account-edit',
              action: () => this.$router.push('/dashboard/account/profile'),
            },
            {
              name: 'Next Of Kin',
              description: 'Manage your beneficiary details',
              icon: 'mdi-account-group',
              action: () => this.$router.push('/dashboard/account/nextofkin'),
            },
          ],
        },
        {
          title: 'Verification',
          items: [
            {
              name: 'KYC Verification',
              description: 'Complete identity verification',
              icon: 'mdi-shield-check',
              action: () => this.$router.push('/dashboard/account/verification'),
            },
          ],
        },
        {
          title: 'Security',
          items: [
            {
              name: 'Change Password',
              description: 'Update your login credentials',
              icon: 'mdi-lock-reset',
              action: () => this.$router.push('/dashboard/account/security'),
            },
          ],
        },
        {
          title: 'Earnings',
          items: [
            {
              name: 'Referral Program',
              description: 'Invite friends and earn rewards',
              icon: 'mdi-gift-outline',
              action: () => this.$router.push('/dashboard/account/referral'),
            },
          ],
        },
        {
          title: 'Account',
          items: [
            {
              name: 'Logout',
              description: 'Sign out of your account',
              icon: 'mdi-logout',
              isLogout: true,
              action: () => this.$store.dispatch('authentication/logoutUser'),
            },
          ],
        },
      ];
    },
  },
};
</script>

<style scoped>
.account-page {
  min-height: 100%;
  background: #f5f7fa; /* soft page background */
}

/* ===== Profile Header ===== */
.profile-header {
  background: linear-gradient(135deg, #062455 0%, #0a3a7a 100%);
  padding: 28px 20px 32px;
  color: white;
}

.profile-header-content {
  max-width: 800px;
  margin: 0 auto;
}

.profile-avatar {
  border: 3px solid rgba(255, 255, 255, 0.25);
  background: white;
}

.profile-name {
  color: white !important;
  font-size: 1.25rem !important;
}

.profile-status {
  font-weight: 600;
  letter-spacing: 0.3px;
}

.profile-meta {
  font-size: 0.875rem;
  opacity: 0.9;
  margin-top: 2px;
}

.meta-label {
  opacity: 0.75;
  margin-right: 6px;
}

.meta-value {
  font-weight: 500;
}

/* ===== Sections ===== */
.account-sections {
  margin-top: -16px; /* slight overlap with header for modern look */
}

.section-title {
  letter-spacing: 0.8px;
}

/* ===== Menu Card ===== */
.menu-card {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06),
              0 1px 2px rgba(0, 0, 0, 0.04);
}

/* ===== Menu Item ===== */
.menu-item {
  display: flex;
  align-items: center;
  padding: 14px 16px;
  cursor: pointer;
  transition: background-color 0.18s ease;
  border-bottom: 1px solid #f0f2f5;
  user-select: none;
}

.menu-item:hover {
  background-color: #f8fafc;
}

.menu-item:active {
  background-color: #f1f5f9;
}

.menu-item--last {
  border-bottom: none;
}

/* Icon container */
.menu-item-icon {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  background: #eef2ff;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  margin-right: 14px;
  transition: background-color 0.18s ease;
}

.menu-item:hover .menu-item-icon {
  background: #e0e7ff;
}

.menu-item-icon--danger {
  background: #fef2f2;
}

.menu-item:hover .menu-item-icon--danger {
  background: #fee2e2;
}

/* Text content */
.menu-item-content {
  flex: 1;
  min-width: 0; /* important for text truncation */
  display: flex;
  flex-direction: column;
}

.menu-item-title {
  font-size: 0.95rem;
  font-weight: 600;
  color: #1e293b;
  line-height: 1.3;
}

.menu-item-title--danger {
  color: #eb5757;
}

.menu-item-desc {
  font-size: 0.8rem;
  color: #64748b;
  margin-top: 2px;
  line-height: 1.3;
}

/* Logout specific */
.menu-item--logout:hover {
  background-color: #fef2f2;
}
</style>