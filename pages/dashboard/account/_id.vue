<template>
  <div class="account-detail-page">
    <div class="page-header mb-6">
      <v-btn fab small color="secondary" icon @click="$router.go(-1)" class="mr-3">
        <v-icon>mdi-arrow-left</v-icon>
      </v-btn>
      <div>
        <h1 class="text-h5 text-sm-h4 font-weight-bold primary--text mb-0">{{ title.name }}</h1>
        <span class="text-body-2 text--secondary">{{ title.sub }}</span>
      </div>
    </div>

    <DashboardCard>
      <keep-alive>
        <component :is="id" />
      </keep-alive>
    </DashboardCard>
  </div>
</template>

<script>
import Security from "@/components/user/security.vue";
import Profile from "@/components/user/profile.vue";
import Nextofkin from "@/components/user/nextofkin.vue";
import Referral from "@/components/user/referral.vue";
import Verification from "@/components/user/verification/verification.vue";
export default {
  layout: "dashboard",
  components: { Security, Profile, Nextofkin, Referral, Verification },
  computed: {
    id() {
      return this.$route.params.id;
    },

    title() {
      const obj = {
        profile: {
          name: "Profile Setting",
          sub: "Edit your profile details here",
        },
        nextofkin: {
          name: "Next Of Kin",
          sub: "We will pass your investment to your next of kin incase life happens",
        },
        verification: {
          name: "KYC Requirement",
          sub: "Before you start your KYC process, see what is required of you",
        },
        pin: {
          name: "Chang Pin",
          sub: "Enter your current pin",
        },
        security: {
          name: "Security",
          sub: "Change your password",
        },
        referral: { name: "Referral Earnings", sub: "Earn while you trade" },
        activities: { name: "Your Activities", sub: "" },
      };

      return obj[this.id];
    },
  },
};
</script>

<style></style>
