<template>
  <v-footer class="public-footer" color="#0a1628" dark>
    <v-container class="py-8">
      <v-row>
        <!-- Brand Column -->
        <v-col cols="12" md="4" class="mb-6 mb-md-0">
          <div class="d-flex align-center mb-4">
            <v-img max-width="48" src="/Clogo.svg" class="mr-2" />
            <span class="text-h5 font-weight-bold white--text">Aureavan</span>
          </div>
          <p class="text--lighten-2 mb-4" style="line-height: 1.6; color: rgba(255,255,255,0.7);">
            A global financial institution delivering innovative banking solutions to individuals, businesses, and communities worldwide.
          </p>
          
          <!-- Social Icons -->
          <div class="d-flex">
            <v-btn v-for="social in socialLinks" :key="social.icon" icon small class="mr-2 social-btn" :href="social.href" target="_blank">
              <v-icon>{{ social.icon }}</v-icon>
            </v-btn>
          </div>
        </v-col>

        <!-- Quick Links -->
        <v-col cols="6" sm="4" md="2">
          <div class="footer-heading mb-3">Explore</div>
          <div v-for="link in exploreLinks" :key="link.name" class="footer-link mb-2">
            <nuxt-link :to="link.route" class="footer-link-item">{{ link.name }}</nuxt-link>
          </div>
        </v-col>

        <v-col cols="6" sm="4" md="2">
          <div class="footer-heading mb-3">Banking</div>
          <div v-for="link in bankingLinks" :key="link.name" class="footer-link mb-2">
            <nuxt-link :to="link.route" class="footer-link-item">{{ link.name }}</nuxt-link>
          </div>
        </v-col>

        <v-col cols="12" sm="4" md="4">
          <div class="footer-heading mb-3">Stay Connected</div>
          <p class="text--lighten-2 mb-3" style="color: rgba(255,255,255,0.65); font-size: 0.9rem;">
            Subscribe for the latest updates and exclusive offers.
          </p>
          <div class="d-flex">
            <v-text-field
              v-model="email"
              dense
              solo
              flat
              placeholder="Your email"
              class="subscribe-input"
              hide-details
            />
            <v-btn color="secondary" class="ml-2 px-6" depressed @click="subscribe">
              Join
            </v-btn>
          </div>
        </v-col>
      </v-row>

      <v-divider class="my-6" style="border-color: rgba(255,255,255,0.1)" />

      <div class="d-flex flex-column flex-sm-row justify-space-between align-center text-caption" style="color: rgba(255,255,255,0.5)">
        <div>© {{ currentYear }} Aureavan Bank. All rights reserved.</div>
        <div class="mt-2 mt-sm-0">
          <span class="mr-4">Privacy Policy</span>
          <span>Terms of Service</span>
        </div>
      </div>
    </v-container>
  </v-footer>
</template>

<script>
export default {
  data() {
    return {
      email: '',
    };
  },
  computed: {
    currentYear() {
      return new Date().getFullYear();
    },
    socialLinks() {
      return [
        { icon: 'mdi-twitter', href: 'https://twitter.com' },
        { icon: 'mdi-linkedin', href: 'https://linkedin.com' },
        { icon: 'mdi-facebook', href: 'https://facebook.com' },
        { icon: 'mdi-instagram', href: 'https://instagram.com' },
      ];
    },
    exploreLinks() {
      return [
        { name: 'Home', route: '/' },
        { name: 'About Us', route: '/about' },
        { name: 'Careers', route: '/careers' },
        { name: 'Contact', route: '/contact' },
      ];
    },
    bankingLinks() {
      return [
        { name: 'Personal Banking', route: '/personal-banking/savings-account' },
        { name: 'Private Banking', route: '/private-banking/banking-services' },
        { name: 'Credit Cards', route: '/personal-banking/credit-card' },
        { name: 'Loans', route: '/personal-banking/personal-loan' },
      ];
    },
  },
  methods: {
    subscribe() {
      if (this.email) {
        this.$emit('subscribe', this.email);
        this.email = '';
      }
    },
  },
};
</script>

<style scoped>
.public-footer {
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.footer-heading {
  font-weight: 600;
  font-size: 0.95rem;
  letter-spacing: 0.5px;
  color: #fff;
}

.footer-link-item {
  color: rgba(255, 255, 255, 0.65);
  font-size: 0.9rem;
  text-decoration: none;
  transition: color 0.2s ease;
}

.footer-link-item:hover {
  color: #2395ff;
}

.social-btn {
  background-color: rgba(255, 255, 255, 0.08);
  transition: all 0.2s ease;
}

.social-btn:hover {
  background-color: #2395ff;
  color: white;
}

.subscribe-input >>> .v-input__slot {
  background-color: rgba(255, 255, 255, 0.08) !important;
  border-radius: 8px;
}
</style>
