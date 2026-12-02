<template>
  <v-container fluid class="auth-page">
    <v-row justify="center" align="center" class="fill-height ma-0">
      <v-col cols="12" sm="10" md="6" lg="4" xl="3">
        <v-card class="auth-card" flat>
          <!-- Logo -->
          <div class="auth-logo text-center pt-6 pb-2">
            <v-avatar
              tile
              size="56"
              class="logo-avatar"
              role="button"
              @click="goto('/')"
            >
              <v-img src="/logo3.svg" contain alt="Aureavan Bank" />
            </v-avatar>
            <h1 class="auth-title mt-3">Welcome back</h1>
            <p class="auth-subtitle">
              Sign in to your
              <span class="brand">Aureavan Bank</span> account
            </p>
          </div>

          <v-form
            ref="form"
            v-model="valid"
            lazy-validation
            class="px-6 pb-2"
            @submit.prevent="submit"
          >
            <v-text-field
              v-model="email"
              label="Email"
              type="email"
              filled
              dense
              dark
              color="secondary"
              :rules="emailRules"
              autocomplete="username"
              class="field"
            />

            <v-text-field
              v-model="password"
              :type="showPassword ? 'text' : 'password'"
              label="Password"
              filled
              dense
              dark
              color="secondary"
              :rules="passwordRules"
              :append-icon="showPassword ? 'mdi-eye' : 'mdi-eye-off'"
              autocomplete="current-password"
              class="field"
              @click:append="showPassword = !showPassword"
            />

            <div class="d-flex align-center justify-space-between mb-4">
              <v-checkbox
                v-model="remember"
                label="Remember me"
                dense
                dark
                color="secondary"
                hide-details
                class="mt-0"
              />
              <v-btn
                text
                small
                to="/forgot-password"
                color="secondary"
                class="text-none px-1"
              >
                Forgot password?
              </v-btn>
            </div>

            <v-btn
              type="submit"
              block
              depressed
              color="secondary"
              class="action-btn"
              :loading="loading.login"
            >
              Sign in
            </v-btn>
          </v-form>

          <div class="auth-footer text-center px-6 pb-6 pt-4">
            <p class="mb-1">
              <span class="footer-text">Don’t have an account?</span>
              <v-btn text small to="/register" color="secondary" class="text-none px-1">
                Create account
              </v-btn>
            </p>
            <p class="security-note">
              <strong>Aureavan Bank</strong> will never ask for your online
              access or private details. Keep your security information private.
            </p>
          </div>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

export default {
  name: 'LoginPage',
  layout: 'welcome',

  data: () => ({
    valid: false,
    email: '',
    password: '',
    showPassword: false,
    remember: false,
  }),

  computed: {
    ...mapGetters({
      loading: 'authentication/getLoading',
    }),

    emailRules() {
      return [
        (v) => !!v || 'Email is required',
        (v) => /.+@.+\..+/.test(v) || 'Enter a valid email',
      ];
    },

    passwordRules() {
      return [
        (v) => !!v || 'Password is required',
        (v) => (v && v.length >= 6) || 'Password must be at least 6 characters',
      ];
    },
  },

  methods: {
    ...mapActions({ loginUser: "authentication/loginUser" }),
    goto(to) {
      this.$router.push(to);
    },
    submit() {
      this.$refs.form.validate();
      if (this.$refs.form.validate()) {
        const payload = {
          email: this.email.trim().toLowerCase(),
          password: this.password,
        };

        console.log(payload);
        this.loginUser(payload);
      }
    },

    clear() {
      this.reset();
      this.resetValidation();
    },

    reset() {
      this.$refs.form.reset();
    },

    resetValidation() {
      this.$refs.form.resetValidation();
    },

    goto(arg) {
      this.$router.push(arg);
    },
  },
};
</script>

<style scoped>
.auth-page {
  min-height: 100vh;
  background: linear-gradient(160deg, #062455 0%, #0a3a7a 45%, #0d4aa8 100%);
  display: flex;
  align-items: center;
}

.auth-card {
  background: rgba(15, 23, 42, 0.55) !important;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 20px !important;
  backdrop-filter: blur(12px);
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.35);
  overflow: hidden;
}

.logo-avatar {
  cursor: pointer;
  transition: transform 0.15s ease;
}
.logo-avatar:hover {
  transform: scale(1.04);
}

.auth-title {
  font-size: 1.4rem;
  font-weight: 700;
  color: white;
  letter-spacing: -0.3px;
  margin: 0;
}

.auth-subtitle {
  font-size: 0.875rem;
  color: rgba(255, 255, 255, 0.6);
  margin: 4px 0 0;
}

.brand {
  color: #2395ff;
  font-weight: 600;
}

.field {
  margin-bottom: 4px;
}
.field >>> .v-input__slot {
  border-top: 10px !important;
}

.action-btn {
  height: 44px !important;
  font-weight: 700 !important;
  text-transform: none !important;
  letter-spacing: 0.2px;
  border-radius: 10px !important;
  box-shadow: 0 4px 14px rgba(35, 149, 255, 0.3) !important;
}

.auth-footer {
  border-top: 1px solid rgba(255, 255, 255, 0.06);
}

.footer-text {
  color: rgba(255, 255, 255, 0.55);
  font-size: 0.875rem;
}

.security-note {
  font-size: 0.75rem;
  color: rgba(255, 255, 255, 0.4);
  line-height: 1.45;
  max-width: 360px;
  margin: 8px auto 0;
}
</style>