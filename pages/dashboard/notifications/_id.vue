<template>
  <div class="notification-detail">
    <div class="page-header mb-6">
      <v-btn fab small color="secondary" icon @click="$router.go(-1)" class="mr-3">
        <v-icon>mdi-arrow-left</v-icon>
      </v-btn>
      <span class="text-caption grey--text">{{ notification && notification.date }}</span>
    </div>

    <DashboardCard>
      <div class="notification-detail-content">
        <div class="notification-badge mb-4">
          <v-chip label small color="secondary" text-color="white">
            <v-icon small left>mdi-bell</v-icon>
            Notification
          </v-chip>
        </div>

        <h2 class="text-h6 text-sm-h5 font-weight-bold primary--text mb-4">
          {{ notification && notification.title }}
        </h2>

        <div class="notification-body" v-html="notification && notification.message"></div>

        <div class="mt-6 pt-4" style="border-top: 1px solid #f0f0f0;">
          <v-btn color="secondary" depressed @click="$router.go(-1)">
            <v-icon left>mdi-arrow-left</v-icon>
            Back to Notifications
          </v-btn>
        </div>
      </div>
    </DashboardCard>
  </div>
</template>

<script>
import { mapGetters } from "vuex";

export default {
  layout: "dashboard",
  computed: {
    ...mapGetters({ state: "admin/getState" }),
    id() {
      return this.$route.params.id;
    },

    notification() {
      const notification = this.state("notifications").find(
        (el) => el.id === this.id
      );
      console.log(notification);
      return notification;
    },
  },
};
</script>

<style></style>
