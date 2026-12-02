<template>
  <v-container fluid class="auth-page">
    <v-row justify="center" align="center" class="fill-height ma-0">
      <v-col cols="12" sm="10" md="7" lg="5" xl="4">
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
            <h1 class="auth-title mt-3">Create Account</h1>
            <p class="auth-subtitle">
              Open an account with
              <span class="brand">Aureavan Bank</span>
            </p>
          </div>

          <!-- Progress steps -->
          <div class="steps-bar px-6 mb-2">
            <div
              v-for="(s, i) in stepLabels"
              :key="s"
              class="step-item"
              :class="{
                'step-item--active': step === i + 1,
                'step-item--done': step > i + 1,
              }"
            >
              <div class="step-dot">
                <v-icon v-if="step > i + 1" size="14" color="white">
                  mdi-check
                </v-icon>
                <span v-else>{{ i + 1 }}</span>
              </div>
              <span class="step-label">{{ s }}</span>
              <div v-if="i < stepLabels.length - 1" class="step-line"></div>
            </div>
          </div>

          <v-form ref="form" v-model="valid" lazy-validation @submit.prevent="onSubmit">
            <!-- STEP 1: Personal -->
            <div v-show="step === 1" class="step-content px-6 pb-2">
              <v-text-field
                v-model="fullName"
                label="Full name"
                filled
                dense
                dark
                color="secondary"
                :rules="step === 1 ? [required('Full name')] : []"
                class="field"
              />
              <v-text-field
                v-model="occupation"
                label="Occupation"
                filled
                dense
                dark
                color="secondary"
                :rules="step === 1 ? [required('Occupation')] : []"
                class="field"
              />
              <v-text-field
                v-model="email"
                label="Email"
                type="email"
                filled
                dense
                dark
                color="secondary"
                :rules="step === 1 ? emailRules : []"
                class="field"
              />
              <v-autocomplete
                v-model="country"
                :items="countryOptions"
                item-text="name"
                item-value="name"
                label="Nationality"
                filled
                dense
                dark
                color="secondary"
                :rules="step === 1 ? [required('Nationality')] : []"
                class="field"
                @change="onCountryChange"
              />
              <v-row dense class="ma-0">
                <v-col cols="4" class="pl-0 pr-1">
                  <v-text-field
                    v-model="areaCode"
                    label="Code"
                    filled
                    dense
                    dark
                    color="secondary"
                    readonly
                    disabled
                    class="field"
                  />
                </v-col>
                <v-col cols="8" class="pr-0 pl-1">
                  <v-text-field
                    v-model="phoneNumber"
                    label="Phone number"
                    type="tel"
                    filled
                    dense
                    dark
                    color="secondary"
                    :rules="step === 1 ? [required('Phone number')] : []"
                    class="field"
                  />
                </v-col>
              </v-row>
              <v-text-field
                v-model="password"
                :type="showPassword ? 'text' : 'password'"
                label="Password"
                filled
                dense
                dark
                color="secondary"
                :rules="step === 1 ? passwordRules : []"
                :append-icon="showPassword ? 'mdi-eye' : 'mdi-eye-off'"
                class="field"
                @click:append="showPassword = !showPassword"
              />

              <v-btn
                block
                depressed
                color="secondary"
                class="action-btn mt-2"
                @click="goNext(1)"
              >
                Continue
                <v-icon right size="18">mdi-arrow-right</v-icon>
              </v-btn>
            </div>

            <!-- STEP 2: Residence -->
            <div v-show="step === 2" class="step-content px-6 pb-2">
              <v-text-field
                v-model="address"
                label="Residence address"
                filled
                dense
                dark
                color="secondary"
                :rules="step === 2 ? [required('Address')] : []"
                class="field"
              />
              <v-select
                v-model="currency"
                :items="currencyOptions"
                item-text="display"
                return-object
                label="Currency"
                filled
                dense
                dark
                color="secondary"
                :rules="step === 2 ? [required('Currency')] : []"
                class="field"
              />
              <v-text-field
                v-model="zipCode"
                label="Zip / Postal code"
                filled
                dense
                dark
                color="secondary"
                :rules="step === 2 ? [required('Zip code')] : []"
                class="field"
              />

              <div class="d-flex mt-2">
                <v-btn
                  outlined
                  color="secondary"
                  class="action-btn-outline mr-3"
                  @click="step = 1"
                >
                  Back
                </v-btn>
                <v-btn
                  depressed
                  color="secondary"
                  class="action-btn flex-grow-1"
                  @click="goNext(2)"
                >
                  Continue
                  <v-icon right size="18">mdi-arrow-right</v-icon>
                </v-btn>
              </div>
            </div>

            <!-- STEP 3: Account -->
            <div v-show="step === 3" class="step-content px-6 pb-2">
              <v-select
                v-model="accType"
                :items="accountTypes"
                label="Account type"
                filled
                dense
                dark
                color="secondary"
                :rules="step === 3 ? [required('Account type')] : []"
                class="field"
              />
              <v-textarea
                v-model="description"
                label="Account description"
                filled
                dense
                dark
                rows="2"
                auto-grow
                color="secondary"
                :rules="step === 3 ? [required('Description')] : []"
                class="field"
              />

              <div class="d-flex mt-2">
                <v-btn
                  outlined
                  color="secondary"
                  class="action-btn-outline mr-3"
                  @click="step = 2"
                >
                  Back
                </v-btn>
                <v-btn
                  type="submit"
                  depressed
                  color="secondary"
                  class="action-btn flex-grow-1"
                  :loading="loading.register"
                >
                  Create account
                </v-btn>
              </div>
            </div>
          </v-form>

          <div class="auth-footer text-center px-6 pb-6 pt-4">
            <p class="mb-1">
              <span class="footer-text">Already have an account?</span>
              <v-btn text small to="/login" color="secondary" class="text-none px-1">
                Sign in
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
  name: 'RegisterPage',
  layout: 'welcome',

  data: () => ({
    valid: false,
    step: 1,
    showPassword: false,

    fullName: '',
    occupation: '',
    email: '',
    country: null,
    areaCode: '',
    phoneNumber: '',
    password: '',
    address: '',
    currency: null,
    zipCode: '',
    accType: '',
    description: '',

    stepLabels: ['Personal', 'Residence', 'Account'],
    accountTypes: [
      'Checking Account',
      'Savings Account',
      'Fixed Deposit',
      'Premium Aureavan Account',
    ],
  }),

  computed: {
    ...mapGetters({
      loading: 'authentication/getLoading',
      countries: 'authentication/getCountries',
      countriesCodes: 'authentication/getCountriesCodes',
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

    countryOptions() {
      return (this.countriesCodes || []).map((c) => ({
        name: c.name,
        numb: c.dial_code,
      }));
    },

    currencyOptions() {
      return (this.countries || []).map((el) => ({
        name: el.currency?.code,
        symbol: el.currency?.symbol || el.isoAlpha2,
        display: `${el.currency?.code || ''} ${
          el.currency?.symbol || el.isoAlpha2 || ''
        }`.trim(),
      }));
    },

    referred() {
      return this.$route.query.ref;
    },
  },

  methods: {
    ...mapActions({ register: 'authentication/register' }),

    required(label) {
      return (v) => !!v || `${label} is required`;
    },

    goto(path) {
      this.$router.push(path);
    },

    onCountryChange(name) {
      const match = (this.countriesCodes || []).find((c) => c.name === name);
      this.areaCode = match?.dial_code || '';
    },

    /**
     * Per-step validation:
     * Rules are only attached to the active step's fields.
     * So form.validate() only checks the current step.
     */
    goNext(fromStep) {
      this.$nextTick(() => {
        if (!this.$refs.form.validate()) return;
        this.step = fromStep + 1;
        this.$refs.form.resetValidation();
      });
    },

    onSubmit() {
      if (!this.$refs.form.validate()) return;

      const payload = {
        name: this.fullName.trim(),
        email: this.email.trim(),
        password: this.password,
        currency: this.currency?.name,
        phoneNumber: `${this.areaCode} ${this.phoneNumber}`.trim(),
        country: this.country,
        address: this.address.trim(),
        occupation: this.occupation.trim(),
        accType: this.accType,
        description: this.description.trim(),
        zipCode: this.zipCode.trim(),
        symbol: this.currency?.symbol?.[0] || this.currency?.symbol,
        date: this.getDate(),
        ...(this.referred ? { referredBy: this.referred } : {}),
      };

      this.register(payload);
    },

    getDate() {
      const date = new Date();
      const months = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December',
      ];
      return `${date.getDate()} ${months[date.getMonth()]}, ${date.getFullYear()}, ${date.toLocaleString(
        'en-US',
        { hour: 'numeric', minute: 'numeric', hour12: true }
      )}`;
    },
  },
};
</script>

<style scoped>
/* shared auth styles — same as login */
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

.steps-bar {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-top: 8px;
}

.step-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  flex: 1;
}

.step-dot {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.12);
  color: rgba(255, 255, 255, 0.5);
  font-size: 0.75rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
  z-index: 1;
}

.step-item--active .step-dot {
  background: #2395ff;
  color: white;
  box-shadow: 0 0 0 4px rgba(35, 149, 255, 0.25);
}

.step-item--done .step-dot {
  background: #22c55e;
  color: white;
}

.step-label {
  font-size: 0.7rem;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.4);
  margin-top: 6px;
  text-transform: uppercase;
  letter-spacing: 0.3px;
}

.step-item--active .step-label,
.step-item--done .step-label {
  color: rgba(255, 255, 255, 0.85);
}

.step-line {
  position: absolute;
  top: 14px;
  left: calc(50% + 16px);
  right: calc(-50% + 16px);
  height: 2px;
  background: rgba(255, 255, 255, 0.12);
  z-index: 0;
}

.step-item--done .step-line {
  background: #22c55e;
}

.field {
  margin-bottom: 4px;
}
.field >>> .v-input__slot {
  border-top-left-radius: 10px !important;
  border-top-right-radius: 10px !important;
}

.action-btn {
  height: 44px !important;
  font-weight: 700 !important;
  text-transform: none !important;
  letter-spacing: 0.2px;
  border-radius: 10px !important;
  box-shadow: 0 4px 14px rgba(35, 149, 255, 0.3) !important;
}

.action-btn-outline {
  height: 44px !important;
  font-weight: 600 !important;
  text-transform: none !important;
  border-radius: 10px !important;
  min-width: 90px;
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