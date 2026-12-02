<template>
  <div class="notifications-page">
    <!-- Header -->
    <div class="page-header mb-6">
      <div class="d-flex align-center">
        <v-btn
          icon
          class="back-btn mr-3"
          aria-label="Go back"
          @click="$router.go(-1)"
        >
          <v-icon color="#64748b">mdi-arrow-left</v-icon>
        </v-btn>

        <div>
          <h1 class="page-title">Notifications</h1>
          <p class="page-subtitle">
            {{ subtitleText }}
          </p>
        </div>
      </div>

      <v-btn
        v-if="unreadCount > 0"
        text
        small
        color="primary"
        class="mark-all-btn"
        @click="markAllAsRead"
      >
        Mark all as read
      </v-btn>
    </div>

    <!-- List -->
    <div v-if="notifications.length" class="notifications-list">
      <div
        v-for="item in notifications"
        :key="item.id"
        class="notification-card"
        :class="{ 'notification-card--read': isRead(item) }"
        role="button"
        tabindex="0"
        @click="openNotification(item)"
        @keydown.enter="openNotification(item)"
        @keydown.space.prevent="openNotification(item)"
      >
        <div
          class="notification-icon"
          :class="{ 'notification-icon--unread': !isRead(item) }"
        >
          <v-icon
            :color="isRead(item) ? '#94a3b8' : '#2395ff'"
            size="20"
          >
            {{ isRead(item) ? 'mdi-bell-outline' : 'mdi-bell-ring' }}
          </v-icon>
        </div>

        <div class="notification-body">
          <div class="notification-top">
            <span class="notification-title">{{ item.title }}</span>
            <span v-if="!isRead(item)" class="unread-dot" aria-label="Unread" />
          </div>

          <div
            class="notification-message"
            v-html="item.message"
          />

          <div class="notification-meta">
            <span>{{ item.date }}</span>
          </div>
        </div>

        <v-icon color="#cbd5e1" size="18" class="chevron">
          mdi-chevron-right
        </v-icon>
      </div>
    </div>

    <!-- Empty state -->
    <div v-else class="empty-state">
      <div class="empty-icon">
        <v-icon size="64" color="#e2e8f0">mdi-bell-off-outline</v-icon>
      </div>
      <h3 class="empty-title">All caught up</h3>
      <p class="empty-text">You have no notifications right now</p>
    </div>
  </div>
</template>

<script>
import { mapActions, mapGetters } from 'vuex';

export default {
  name: 'NotificationsPage',
  layout: 'dashboard',

  computed: {
    ...mapGetters({
      user: 'authentication/getUser',
      getUserNotification: 'admin/getUserNotification',
    }),

    userId() {
      return this.user?.userID ?? null;
    },

    notifications() {
      const list = this.getUserNotification(this.userId) || [];

      return [...list].sort(
        (a, b) => new Date(b.date) - new Date(a.date)
      );
    },

    unreadCount() {
      return this.notifications.filter((n) => !this.isRead(n)).length;
    },

    subtitleText() {
      const total = this.notifications.length;
      if (!total) return 'No messages';
      if (this.unreadCount === 0) return `${total} messages · All read`;
      return `${total} messages · ${this.unreadCount} unread`;
    },
  },

  methods: {
    ...mapActions({
      updateNotification: 'controller/updateNotification',
    }),

    isRead(notification) {
      if (!this.userId || !notification?.to) return true;

      const entry = notification.to.find(
        (el) => String(el.user?.userID) === String(this.userId)
      );

      return Boolean(entry?.open);
    },

    openNotification(notification) {
      if (!this.userId || !notification) return;

      const entry = notification.to?.find(
        (el) => String(el.user?.userID) === String(this.userId)
      );

      if (entry && !entry.open) {
        // Avoid mutating store data in place when possible;
        // prefer a clean payload for the action.
        const updated = {
          ...notification,
          to: notification.to.map((el) =>
            String(el.user?.userID) === String(this.userId)
              ? { ...el, open: true }
              : el
          ),
        };
        this.updateNotification(updated);
      }

      this.$router.push(`/dashboard/notifications/${notification.id}`);
    },

    markAllAsRead() {
      this.notifications.forEach((n) => {
        if (!this.isRead(n)) {
          const updated = {
            ...n,
            to: n.to.map((el) =>
              String(el.user?.userID) === String(this.userId)
                ? { ...el, open: true }
                : el
            ),
          };
          this.updateNotification(updated);
        }
      });
    },
  },
};
</script>

<style scoped>
.notifications-page {
  min-height: 100%;
  max-width: 800px;
}

/* Header */
.page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
}

.back-btn {
  background: #f1f5f9 !important;
}

.page-title {
  font-size: 1.35rem;
  font-weight: 700;
  color: #062455;
  letter-spacing: -0.3px;
  margin: 0;
  line-height: 1.25;
}

.page-subtitle {
  font-size: 0.85rem;
  color: #64748b;
  margin: 2px 0 0;
}

.mark-all-btn {
  text-transform: none !important;
  font-weight: 600 !important;
  letter-spacing: 0.1px;
}

/* List */
.notifications-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.notification-card {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  padding: 16px;
  background: white;
  border-radius: 14px;
  border: 1px solid #f1f5f9;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
  cursor: pointer;
  transition: transform 0.15s ease, box-shadow 0.15s ease, border-color 0.15s ease;
  user-select: none;
}

.notification-card:hover {
  transform: translateY(-1px);
  box-shadow: 0 6px 16px rgba(6, 36, 85, 0.08);
  border-color: #e2e8f0;
}

.notification-card:active {
  transform: translateY(0);
}

.notification-card--read {
  background: #fafbfc;
}

.notification-card--read .notification-title {
  font-weight: 600;
  color: #475569;
}

.notification-card--read .notification-message {
  color: #94a3b8;
}

/* Icon */
.notification-icon {
  width: 42px;
  height: 42px;
  border-radius: 12px;
  background: #f1f5f9;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.notification-icon--unread {
  background: #eff6ff;
}

/* Body */
.notification-body {
  flex: 1;
  min-width: 0;
}

.notification-top {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 4px;
}

.notification-title {
  font-size: 0.95rem;
  font-weight: 700;
  color: #0f172a;
  line-height: 1.3;
}

.unread-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #2395ff;
  flex-shrink: 0;
}

.notification-message {
  font-size: 0.85rem;
  color: #64748b;
  line-height: 1.45;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.notification-message >>> p {
  margin: 0;
}

.notification-meta {
  margin-top: 6px;
  font-size: 0.75rem;
  color: #94a3b8;
  font-weight: 500;
}

.chevron {
  flex-shrink: 0;
  margin-top: 10px;
}

/* Empty */
.empty-state {
  text-align: center;
  padding: 64px 24px;
}

.empty-icon {
  width: 96px;
  height: 96px;
  border-radius: 50%;
  background: #f8fafc;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto;
}

.empty-title {
  font-size: 1.15rem;
  font-weight: 700;
  color: #1e293b;
  margin: 16px 0 6px;
}

.empty-text {
  font-size: 0.9rem;
  color: #94a3b8;
  margin: 0;
}
</style>