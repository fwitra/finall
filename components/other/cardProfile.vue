<template>
  <v-card class="profile-card" rounded="xl" flat>
    <!-- Soft top accent -->
    <!-- <div class="profile-card-accent"></div> -->

    <v-card-text class="pa-5">
      <!-- Header: Avatar + Identity -->
      <div class="d-flex align-center mb-5">
        <div class="avatar-wrapper pa-4">
          <v-avatar size="72" rounded="lg" class="profile-avatar">
            <v-img
              v-if="avatarSrc"
              :src="avatarSrc"
              contain
              alt="Profile"
            />
            <v-img
              v-else
              src="/logo8.svg"
              contain
              alt="Profile"
            />
          </v-avatar>
          <div
            class="status-dot"
            :class="isVerified ? 'status-dot--verified' : 'status-dot--pending'"
          ></div>
        </div>

        <div class="ml-4 flex-grow-1 min-width-0">
          <div class="profile-name text-truncate">
            {{ user?.name || '—' }}
          </div>
          <div class="profile-email text-truncate mt-1">
            {{ user?.email || '—' }}
          </div>

          <v-chip
            small
            label
            :color="isVerified ? 'success' : 'warning'"
            text-color="white"
            class="mt-2 profile-status-chip"
          >
            <v-icon small left>
              {{ isVerified ? 'mdi-check-circle' : 'mdi-clock-outline' }}
            </v-icon>
            {{ isVerified ? 'Verified' : 'Pending Verification' }}
          </v-chip>
        </div>
      </div>

      <!-- Divider -->
      <div class="profile-divider mb-4"></div>

      <div class="info-grid">
  <!-- Account Number -->
  <div class="info-item">
    <div class="info-icon">
      <v-icon size="18" color="#062455">mdi-card-account-details-outline</v-icon>
    </div>
    <div class="info-content">
      <span class="info-label">Account Number</span>
      <span class="info-value">{{ user?.account?.accNumber || '—' }}</span>
    </div>
  </div>

  <!-- Phone -->
  <div class="info-item">
    <div class="info-icon">
      <v-icon size="18" color="#062455">mdi-phone-outline</v-icon>
    </div>
    <div class="info-content">
      <span class="info-label">Phone</span>
      <span class="info-value">
        {{ user?.phoneNumber || user?.account?.phoneNumber || '—' }}
      </span>
    </div>
  </div>

  <!-- Member Since -->
  <div class="info-item">
    <div class="info-icon">
      <v-icon size="18" color="#062455">mdi-calendar-outline</v-icon>
    </div>
    <div class="info-content">
      <span class="info-label">Member Since</span>
      <span class="info-value">{{ memberSince }}</span>
    </div>
  </div>

  <!-- Account Type -->
  <div class="info-item">
    <div class="info-icon">
      <v-icon size="18" color="#062455">mdi-shield-check-outline</v-icon>
    </div>
    <div class="info-content">
      <span class="info-label">Account Type</span>
      <span class="info-value">{{ accountType }}</span>
    </div>
  </div>
</div>

      <!-- Optional quick action -->
      <div v-if="showAction" class="mt-5">
        <v-btn
          block
          depressed
          class="profile-action-btn"
          to="/dashboard/account/profile"
        >
          <v-icon left size="18">mdi-account-edit-outline</v-icon>
          Edit Profile
        </v-btn>
      </div>
    </v-card-text>
  </v-card>
</template>

<script>
import { mapGetters } from 'vuex';

export default {
  name: 'ProfileSummaryCard',

  props: {
    /** Optional custom avatar URL */
    avatarSrc: {
      type: String,
      default: '',
    },
    /** Show the Edit Profile button */
    showAction: {
      type: Boolean,
      default: true,
    },
  },

  computed: {
    ...mapGetters({
      user: 'authentication/getUser',
    }),

    isVerified() {
      return Boolean(this.user?.account?.status);
    },

    memberSince() {
      const date = this.user && this.user?.joinDate
      if (!date) return '—';

      try {
        return new Date(date).toLocaleDateString(undefined, {
          year: 'numeric',
          month: 'short',
        });
      } catch {
        return '—';
      }
    },

    accountType() {
      return (
        this.user?.account?.type ||
        this.user?.accountType ||
        'Standard'
      );
    },
  },
};
</script>

<style scoped>
.profile-card {
  position: relative;
  background: white;
  border-radius: 20px !important;
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06),
  0 1px 2px rgba(0, 0, 0, 0.04);
  border: 1px solid #f1f5f9;
}

/* Soft top accent bar */
/* .profile-card-accent {
  height: 4px;
  background: linear-gradient(90deg, #062455 0%, #2395ff 50%, #0d4aa8 100%);
} */

/* Avatar */
.avatar-wrapper {
  position: relative;
  flex-shrink: 0;
}

.profile-avatar {
  border: 2.5px solid #e0e7ff;
  background: #f8fafc;
  box-shadow: 0 2px 8px rgba(6, 36, 85, 0.08);
}

.status-dot {
  position: absolute;
  bottom: 2px;
  right: 2px;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  border: 2.5px solid white;
}

.status-dot--verified {
  background: #22c55e;
}

.status-dot--pending {
  background: #f59e0b;
}

/* Text */
.profile-name {
  font-size: 1.15rem;
  font-weight: 700;
  color: #0f172a;
  line-height: 1.3;
  letter-spacing: -0.3px;
}

.profile-email {
  font-size: 0.85rem;
  color: #64748b;
  line-height: 1.3;
}

.profile-status-chip {
  font-weight: 600;
  letter-spacing: 0.2px;
  border-radius: 20px !important;
  height: 24px !important;
}

/* Divider */
.profile-divider {
  height: 1px;
  background: linear-gradient(
    90deg,
    transparent 0%,
    #e2e8f0 15%,
    #e2e8f0 85%,
    transparent 100%
  );
}

/* Info Grid */
.info-grid {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.info-item {
  display: flex;
  align-items: center;
  gap: 12px;
}

.info-icon {
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background: #eef2ff;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.info-content {
  display: flex;
  flex-direction: column;
  min-width: 0;
  flex: 1;
}

.info-label {
  font-size: 0.72rem;
  font-weight: 600;
  color: #94a3b8;
  text-transform: uppercase;
  letter-spacing: 0.4px;
  line-height: 1.2;
}

.info-value {
  font-size: 0.9rem;
  font-weight: 600;
  color: #1e293b;
  line-height: 1.35;
  margin-top: 1px;
  word-break: break-all;
}

/* Action button */
.profile-action-btn {
  background: #062455 !important;
  color: white !important;
  font-weight: 600 !important;
  text-transform: none !important;
  letter-spacing: 0.2px;
  border-radius: 12px !important;
  height: 44px !important;
  box-shadow: 0 4px 12px rgba(6, 36, 85, 0.2) !important;
  transition: transform 0.15s ease, box-shadow 0.15s ease;
}

.profile-action-btn:hover {
  transform: translateY(-1px);
  box-shadow: 0 6px 16px rgba(6, 36, 85, 0.28) !important;
}

.min-width-0 {
  min-width: 0;
}

.info-grid {
  display: grid;
  grid-template-columns: 1fr;          /* mobile: 1 column */
  gap: 14px;
}

/* tablet & up → 2 columns */
@media (min-width: 600px) {
  .info-grid {
    grid-template-columns: 1fr 1fr;
  }
}
</style>