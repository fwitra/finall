<template>
  <v-container fluid class="admin-user-page pa-4 pa-md-6">
    <v-row justify="center" class="ma-0">
      <!-- ================= USER HEADER ================= -->
      <v-col cols="12" md="10" class="pa-0 mb-6">
        <v-card class="user-header-card dark" dark flat>
          <div class="user-header-accent"></div>

          <v-card-text class="pa-5">
            <div class="d-flex align-center mb-5">
              <v-btn
                icon
                small
                class="back-btn mr-3"
                @click="$router.go(-1)"
              >
                <v-icon size="20">mdi-arrow-left</v-icon>
              </v-btn>

              <div class="flex-grow-1 min-width-0">
                <div class="d-flex align-center flex-wrap">
                  <h1 class="user-name text-h6 text-sm-h5 font-weight-bold mb-0">
                    {{ user?.name || '—' }}
                  </h1>
                  <v-chip
                    small
                    label
                    class="ml-3"
                    :color="isVerified ? 'success' : 'error'"
                    text-color="white"
                  >
                    <v-icon small left>
                      {{ isVerified ? 'mdi-check-circle' : 'mdi-alert-circle' }}
                    </v-icon>
                    {{ isVerified ? 'Verified' : 'Not Verified' }}
                  </v-chip>
                </div>
                <div class="user-email text-body-2 mt-1">
                  {{ user?.email || '—' }}
                </div>
              </div>

              <v-btn
                depressed
                color="secondary"
                class="edit-btn"
                @click="goToEdit"
              >
                <v-icon left size="18">mdi-pencil</v-icon>
                Edit
              </v-btn>
            </div>

            <!-- Basic info -->
            <div class="info-grid">
              <div class="info-item">
                <span class="info-label">Account No</span>
                <span class="info-value">{{ user?.account?.accNumber || '—' }}</span>
              </div>
              <div class="info-item">
                <span class="info-label">Phone</span>
                <span class="info-value">{{ user?.phoneNumber || '—' }}</span>
              </div>
              <div class="info-item">
                <span class="info-label">Password</span>
                <span class="info-value password-mask">{{ user?.password || '—' }}</span>
              </div>
              <div class="info-item">
                <span class="info-label">User ID</span>
                <span class="info-value text-truncate">{{ user?.userID || '—' }}</span>
              </div>
            </div>

            <!-- Balances -->
            <div class="balance-row mt-5">
              <div class="balance-card">
                <span class="balance-label">Available Balance</span>
                <span class="balance-value">{{ formatMoney(user?.wallet?.balance) }}</span>
              </div>
              <div class="balance-card">
                <span class="balance-label">Book Balance</span>
                <span class="balance-value">{{ formatMoney(user?.wallet?.book) }}</span>
              </div>
              <div class="balance-card">
                <span class="balance-label">Transfer Limit</span>
                <span class="balance-value">{{ formatMoney(user?.limits?.transfer) }}</span>
              </div>
              <div class="balance-card">
                <span class="balance-label">Withdraw Limit</span>
                <span class="balance-value">{{ formatMoney(user?.limits?.withdraw) }}</span>
              </div>
            </div>
          </v-card-text>
        </v-card>
      </v-col>

      <!-- ================= VIRTUAL CARD ================= -->
      <v-col cols="12" md="10" class="pa-0 mb-4">
        <v-card class="section-card dark" dark flat>
          <div class="section-header" role="button" @click="showCard = !showCard">
            <div class="d-flex align-center">
              <v-icon size="20" class="mr-2">mdi-credit-card-outline</v-icon>
              <span class="section-title">Virtual Card</span>
              <v-chip
                v-if="card"
                small
                label
                class="ml-3"
                :color="card.active ? 'success' : 'error'"
                text-color="white"
              >
                {{ card.active ? 'Active' : 'Inactive' }}
              </v-chip>
            </div>
            <v-icon>{{ showCard ? 'mdi-chevron-up' : 'mdi-chevron-down' }}</v-icon>
          </div>

          <v-expand-transition>
            <div v-show="showCard" class="section-body">
              <div v-if="!card" class="empty-state">No virtual card found.</div>

              <template v-else>
                <div
                  v-if="card.block"
                  class="blocked-banner d-flex align-center justify-center mb-4"
                >
                  <span class="font-weight-medium">This card is blocked</span>
                  <v-btn
                    small
                    depressed
                    color="white"
                    class="ml-3 error--text"
                    :loading="loading.card"
                  >
                    Unblock
                  </v-btn>
                </div>

                <div class="detail-grid">
                  <div class="detail-item">
                    <span class="detail-label">Card Type</span>
                    <span class="detail-value">{{ card.type || '—' }}</span>
                  </div>
                  <div class="detail-item">
                    <span class="detail-label">Card Number</span>
                    <span class="detail-value">{{ card.number || '—' }}</span>
                  </div>
                  <div class="detail-item">
                    <span class="detail-label">Expiry</span>
                    <span class="detail-value">{{ card.expiryDate || '—' }}</span>
                  </div>
                  <div class="detail-item">
                    <span class="detail-label">CVV</span>
                    <span class="detail-value">{{ card.cvv || '—' }}</span>
                  </div>
                  <div class="detail-item">
                    <span class="detail-label">Date Created</span>
                    <span class="detail-value">{{ card.date || '—' }}</span>
                  </div>
                </div>
              </template>
            </div>
          </v-expand-transition>
        </v-card>
      </v-col>

      <!-- ================= NEXT OF KIN ================= -->
      <v-col cols="12" md="10" class="pa-0 mb-4">
        <v-card class="section-card dark" dark flat>
          <div class="section-header" role="button" @click="nextOfKin = !nextOfKin">
            <div class="d-flex align-center">
              <v-icon size="20" class="mr-2">mdi-account-heart-outline</v-icon>
              <span class="section-title">Next of Kin</span>
            </div>
            <v-icon>{{ nextOfKin ? 'mdi-chevron-up' : 'mdi-chevron-down' }}</v-icon>
          </div>

          <v-expand-transition>
            <div v-show="nextOfKin" class="section-body">
              <div class="detail-grid">
                <div class="detail-item">
                  <span class="detail-label">Full Name</span>
                  <span class="detail-value">{{ user?.nextofkin?.name || '—' }}</span>
                </div>
                <div class="detail-item">
                  <span class="detail-label">Email</span>
                  <span class="detail-value">{{ user?.nextofkin?.email || '—' }}</span>
                </div>
                <div class="detail-item">
                  <span class="detail-label">Phone</span>
                  <span class="detail-value">{{ user?.nextofkin?.phoneNumber || '—' }}</span>
                </div>
                <div class="detail-item">
                  <span class="detail-label">Relationship</span>
                  <span class="detail-value">{{ user?.nextofkin?.relationship || '—' }}</span>
                </div>
              </div>
            </div>
          </v-expand-transition>
        </v-card>
      </v-col>

      <!-- ================= COPY TRADER ================= -->
      <v-col v-if="user?.trader" cols="12" md="10" class="pa-0 mb-6">
        <v-card class="trader-card dark" dark flat>
          <v-card-text class="pa-4">
            <div class="trader-label mb-3">Copy Trader</div>

            <div class="d-flex flex-wrap align-center">
              <div class="d-flex align-center flex-grow-1 mb-3 mb-sm-0">
                <v-avatar size="48" color="secondary" class="mr-3">
                  <v-img src="/logo1.svg" contain />
                </v-avatar>
                <div>
                  <div class="d-flex align-center">
                    <span class="trader-name">{{ user.trader.name }}</span>
                    <v-chip small label color="secondary" class="ml-2 dark--text text-caption">
                      {{ user.trader.risk }} risk
                    </v-chip>
                  </div>
                  <div class="trader-meta mt-1">
                    <v-icon x-small color="secondary" class="mr-1">mdi-star</v-icon>
                    {{ user.trader.achiever }} achiever
                  </div>
                </div>
              </div>

              <div class="trader-stats d-flex">
                <div class="stat-item">
                  <span class="stat-label">Gain</span>
                  <span class="stat-value success--text">+{{ user.trader.gain }}%</span>
                </div>
                <div class="stat-item">
                  <span class="stat-label">Copiers</span>
                  <span class="stat-value">{{ user.trader.coppiers }}</span>
                </div>
                <div class="stat-item">
                  <span class="stat-label">Commission</span>
                  <span class="stat-value">{{ user.trader.commission }}%</span>
                </div>
              </div>
            </div>
          </v-card-text>
        </v-card>
      </v-col>

      <!-- ================= TABS ================= -->
      <v-col cols="12" md="10" class="pa-0 mb-4">
        <div class="tabs-wrapper dark">
          <button
            v-for="tab in tabs"
            :key="tab.value"
            class="tab-btn"
            :class="{ 'tab-btn--active': active === tab.value }"
            @click="active = tab.value"
          >
            {{ tab.label }}
          </button>
        </div>
      </v-col>

      <!-- ================= DEPOSIT ================= -->
      <v-col v-if="active === 'deposit'" cols="12" md="10" class="pa-0">
        <v-data-table
          dark
          class="admin-table dark"
          :headers="HeadD"
          :items="deposits"
          :search="searchD"
          :loading="loading.deposit"
          loading-text="Loading deposits..."
          sort-by="date"
        >
          <template #top>
            <div class="table-toolbar dark">
              <div class="d-flex align-center">
                <span class="table-title">Deposits</span>
                <v-chip small label outlined color="secondary" class="ml-2">
                  {{ deposits?.length || 0 }}
                </v-chip>
              </div>
              <v-text-field
                v-model="searchD"
                dense
                hide-details
                prepend-inner-icon="mdi-magnify"
                placeholder="Search..."
                class="table-search"
                solo
                flat
              />
            </div>
          </template>

          <template #item.status="{ item }">
            <v-chip small outlined :color="getColor(item.status)" class="text-uppercase">
              {{ item.status }}
            </v-chip>
          </template>

          <template #item.actions="{ item }">
            <v-btn
              small
              depressed
              color="secondary"
              class="mr-1 dark--text"
              :disabled="!isPending(item.status)"
              @click="depositFN('approve', item)"
            >
              Approve
            </v-btn>
            <v-btn
              small
              depressed
              color="error"
              :disabled="!isPending(item.status)"
              @click="depositFN('decline', item)"
            >
              Decline
            </v-btn>
          </template>

          <template #item.view="{ item }">
            <v-btn small outlined color="secondary" @click="toggleModal(true, item)">
              View
            </v-btn>
          </template>
        </v-data-table>
      </v-col>

      <!-- ================= WITHDRAW ================= -->
      <v-col v-if="active === 'withdraw'" cols="12" md="10" class="pa-0">
        <v-data-table
          dark
          class="admin-table dark"
          :headers="HeadW"
          :items="withdraws"
          :search="searchW"
          :loading="loading.withdraw"
          loading-text="Loading withdrawals..."
          sort-by="date"
        >
          <template #top>
            <div class="table-toolbar dark">
              <div class="d-flex align-center">
                <span class="table-title">Withdrawals</span>
                <v-chip small label outlined color="secondary" class="ml-2">
                  {{ withdraws?.length || 0 }}
                </v-chip>
              </div>
              <v-text-field
                v-model="searchW"
                dense
                hide-details
                prepend-inner-icon="mdi-magnify"
                placeholder="Search..."
                class="table-search"
                solo
                flat
              />
            </div>
          </template>

          <template #item.status="{ item }">
            <v-chip small outlined :color="getColor(item.status)" class="text-uppercase">
              {{ item.status }}
            </v-chip>
          </template>

          <template #item.actions="{ item }">
            <v-btn
              small
              depressed
              color="secondary"
              class="mr-1 dark--text"
              :disabled="!isPending(item.status)"
              @click="withdrawFN('approve', item)"
            >
              Approve
            </v-btn>
            <v-btn
              small
              depressed
              color="error"
              :disabled="!isPending(item.status)"
              @click="withdrawFN('decline', item)"
            >
              Decline
            </v-btn>
          </template>

          <template #item.view="{ item }">
            <v-btn small outlined color="secondary" @click="toggleModal(true, item)">
              View
            </v-btn>
          </template>
        </v-data-table>
      </v-col>

      <!-- ================= TRANSFER ================= -->
      <v-col v-if="active === 'transfer'" cols="12" md="10" class="pa-0">
        <v-data-table
          dark
          class="admin-table dark"
          :headers="HeadT"
          :items="transfers"
          :search="searchT"
          :loading="loading.transfer"
          loading-text="Loading transfers..."
          sort-by="date"
        >
          <template #top>
            <div class="table-toolbar dark">
              <div class="d-flex align-center">
                <span class="table-title">Transfers</span>
                <v-chip small label outlined color="secondary" class="ml-2">
                  {{ transfers?.length || 0 }}
                </v-chip>
              </div>
              <v-text-field
                v-model="searchT"
                dense
                hide-details
                prepend-inner-icon="mdi-magnify"
                placeholder="Search..."
                class="table-search"
                solo
                flat
              />
            </div>
          </template>

          <template #item.status="{ item }">
            <v-chip small outlined :color="getColor(item.status)" class="text-uppercase">
              {{ item.status }}
            </v-chip>
          </template>

          <template #item.actions="{ item }">
            <v-btn
              small
              depressed
              color="secondary"
              class="mr-1 dark--text"
              :disabled="!isPending(item.status)"
              @click="transferFN('approve', item)"
            >
              Approve
            </v-btn>
            <v-btn
              small
              depressed
              color="error"
              :disabled="!isPending(item.status)"
              @click="transferFN('decline', item)"
            >
              Decline
            </v-btn>
          </template>

          <template #item.view="{ item }">
            <v-btn small outlined color="secondary" @click="toggleModal(true, item)">
              View
            </v-btn>
          </template>
        </v-data-table>
      </v-col>

      <!-- ================= LOAN ================= -->
      <v-col v-if="active === 'loan'" cols="12" md="10" class="pa-0">
        <v-data-table
          dark
          class="admin-table dark"
          :headers="HeadL"
          :items="loans"
          :search="searchL"
          :loading="loading.loan"
          loading-text="Loading loans..."
          sort-by="date"
        >
          <template #top>
            <div class="table-toolbar dark">
              <div class="d-flex align-center">
                <span class="table-title">Loans</span>
                <v-chip small label outlined color="secondary" class="ml-2">
                  {{ loans?.length || 0 }}
                </v-chip>
              </div>
              <v-text-field
                v-model="searchL"
                dense
                hide-details
                prepend-inner-icon="mdi-magnify"
                placeholder="Search..."
                class="table-search"
                solo
                flat
              />
            </div>
          </template>

          <template #item.status="{ item }">
            <v-chip small outlined :color="getColor(item.status)" class="text-uppercase">
              {{ item.status }}
            </v-chip>
          </template>

          <template #item.actions="{ item }">
            <v-btn
              small
              depressed
              color="secondary"
              class="mr-1 dark--text"
              :disabled="!isPending(item.status)"
              @click="loanFN('approve', item)"
            >
              Approve
            </v-btn>
            <v-btn
              small
              depressed
              color="error"
              :disabled="!isPending(item.status)"
              @click="loanFN('decline', item)"
            >
              Decline
            </v-btn>
          </template>

          <template #item.view="{ item }">
            <v-btn small outlined color="secondary" @click="toggleModal(true, item)">
              View
            </v-btn>
          </template>
        </v-data-table>
      </v-col>

      <!-- ================= VERIFICATION ================= -->
      <v-col v-if="active === 'verification'" cols="12" md="10" class="pa-0">
        <v-row class="ma-0">
          <v-col cols="12" md="6" class="pa-2">
            <v-card class="verification-card dark" dark flat>
              <div class="d-flex align-center mb-3">
                <span class="section-title">Face Verification</span>
                <v-spacer />
                <v-chip
                  small
                  label
                  :color="getColor(verification?.selfie?.status)"
                  class="dark--text"
                >
                  {{ verification?.selfie?.status || 'None' }}
                </v-chip>
              </div>

              <div class="text-caption mb-3 grey--text">
                Type: <span class="secondary--text">Selfie</span>
              </div>

              <div v-if="verification?.selfie" class="text-center mb-4">
                <v-img
                  :src="verification.selfie.photo"
                  max-height="220"
                  contain
                  class="rounded-lg"
                />
              </div>
              <div v-else class="empty-state mb-4">No document submitted</div>

              <template v-if="verification?.selfie">
                <v-btn
                  block
                  depressed
                  color="secondary"
                  class="mb-2 dark--text"
                  @click="verificationFN('approve', 'selfie', verification.selfie)"
                >
                  Approve
                </v-btn>
                <v-btn
                  block
                  depressed
                  color="error"
                  @click="verificationFN('decline', 'selfie', verification.selfie)"
                >
                  Decline
                </v-btn>
              </template>
            </v-card>
          </v-col>

          <v-col cols="12" md="6" class="pa-2">
            <v-card class="verification-card dark" dark flat>
              <div class="d-flex align-center mb-3">
                <span class="section-title">Identity Verification</span>
                <v-spacer />
                <v-chip
                  small
                  label
                  :color="getColor(verification?.identity?.status)"
                  class="dark--text"
                >
                  {{ verification?.identity?.status || 'None' }}
                </v-chip>
              </div>

              <div class="text-caption mb-3 grey--text">
                Type:
                <span class="secondary--text">
                  {{ verification?.identity?.type || '—' }}
                </span>
              </div>

              <div
                v-if="verification?.identity"
                class="d-flex flex-wrap justify-center mb-4"
              >
                <v-img
                  :src="verification.identity.front"
                  max-height="160"
                  max-width="48%"
                  contain
                  class="rounded-lg ma-1"
                />
                <v-img
                  :src="verification.identity.back"
                  max-height="160"
                  max-width="48%"
                  contain
                  class="rounded-lg ma-1"
                />
              </div>
              <div v-else class="empty-state mb-4">No document submitted</div>

              <template v-if="verification?.identity">
                <v-btn
                  block
                  depressed
                  color="secondary"
                  class="mb-2 dark--text"
                  @click="verificationFN('approve', 'identity', verification.identity)"
                >
                  Approve
                </v-btn>
                <v-btn
                  block
                  depressed
                  color="error"
                  @click="verificationFN('decline', 'identity', verification.identity)"
                >
                  Decline
                </v-btn>
              </template>
            </v-card>
          </v-col>
        </v-row>
      </v-col>
    </v-row>

    <w-transaction-details
      :transaction="transaction"
      :modal="modal"
      :toggle="toggleModal"
    />
  </v-container>
</template>

<script>
import { mapActions, mapGetters } from 'vuex';
import wTransactionDetails from '~/components/other/wTransactionDetails.vue';

export default {
  name: 'AdminUserDetail',
  components: { wTransactionDetails },
  layout: 'admin',

  data: () => ({
    active: 'deposit',
    modal: false,
    transaction: {},
    nextOfKin: false,
    showCard: false,
    searchD: '',
    searchW: '',
    searchL: '',
    searchT: '',

    tabs: [
      { label: 'Deposit', value: 'deposit' },
      { label: 'Withdraw', value: 'withdraw' },
      { label: 'Transfer', value: 'transfer' },
      { label: 'Verification', value: 'verification' },
      { label: 'Loan', value: 'loan' },
    ],

    HeadD: [
      { text: 'Amount', value: 'dAmount', sortable: false },
      { text: 'Date', value: 'date' },
      { text: 'Status', value: 'status' },
      { text: 'Actions', value: 'actions', sortable: false },
      { text: 'View', value: 'view', sortable: false },
    ],
    HeadW: [
      { text: 'Amount', value: 'dAmount', sortable: false },
      { text: 'Method', value: 'method' },
      { text: 'Details', value: 'details' },
      { text: 'Date', value: 'date' },
      { text: 'Status', value: 'status' },
      { text: 'Actions', value: 'actions', sortable: false },
      { text: 'View', value: 'view', sortable: false },
    ],
    HeadL: [
      { text: 'Amount', value: 'dAmount', sortable: false },
      { text: 'Monthly Payment', value: 'dMonthlyPayment' },
      { text: 'Details', value: 'details' },
      { text: 'Date', value: 'date' },
      { text: 'Status', value: 'status' },
      { text: 'Actions', value: 'actions', sortable: false },
      { text: 'View', value: 'view', sortable: false },
    ],
    HeadT: [
      { text: 'Amount', value: 'dAmount', sortable: false },
      { text: 'Date', value: 'date' },
      { text: 'Status', value: 'status' },
      { text: 'Actions', value: 'actions', sortable: false },
      { text: 'View', value: 'view', sortable: false },
    ],
  }),

  computed: {
    ...mapGetters({
      loading: 'admin/getLoading',
      getUserByID: 'admin/getUserByID',
      getDepositsByID: 'admin/getDepositsByID',
      getWithdrawByID: 'admin/getWithdrawByID',
      getVerificationByID: 'admin/getVerificationByID',
      getLoanByID: 'admin/getLoanByID',
      getTransferByID: 'admin/getTransferByID',
      getCardByID: 'admin/getCardByID',
    }),

    userId() {
      return this.$route.params.id;
    },

    user() {
      return this.getUserByID(this.userId);
    },

    isVerified() {
      return Boolean(this.user?.account?.status);
    },

    card() {
      const cards = this.getCardByID(this.userId) || [];
      return cards[0] || null;
    },

    verification() {
      const arr = this.getVerificationByID(this.userId) || [];
      const obj = {};
      arr.forEach((el) => {
        const key = el.doc?.toLowerCase();
        if (key === 'identity') obj.identity = el;
        if (key === 'selfie') obj.selfie = el;
      });
      return Object.keys(obj).length ? obj : null;
    },

    deposits() {
      return (this.getDepositsByID(this.userId) || []).map((el) => ({
        ...el,
        dAmount: this.formatMoney(el.amount),
      }));
    },

    withdraws() {
      return (this.getWithdrawByID(this.userId) || []).map((el) => {
        const detailsMap = {
          Bitcoin: el.wallet,
          Ethereum: el.wallet,
          'Perfect Money': el.wallet,
          Litecoin: el.wallet,
          Payeer: el.wallet,
          'Bank Transfer': `Bank: ${el.Bank}, Acc Name: ${el.accName}, Acc No: ${el.accNumber}`,
          'Cash App Tag': el.tag,
          Paypal: el.paypal,
        };
        return {
          ...el,
          details: detailsMap[el.method] || '—',
          dAmount: this.formatMoney(el.amount),
        };
      });
    },

    loans() {
      return (this.getLoanByID(this.userId) || []).map((el) => ({
        ...el,
        details: el.description,
        dAmount: this.formatMoney(el.amount),
        dMonthlyPayment: this.formatMoney(el.monthlyPayment),
      }));
    },

    transfers() {
      return (this.getTransferByID(this.userId) || []).map((el) => ({
        ...el,
        dAmount: this.formatMoney(el.amount),
      }));
    },
  },

  methods: {
    ...mapActions({
      updateDeposit: 'admin/updateDeposit',
      updateWithdraw: 'admin/updateWithdraw',
      updateLoan: 'admin/updateLoan',
      updateVerification: 'admin/updateVerification',
      notificationFN: 'admin/notificationFN',
      updateTransfer: 'admin/updateTransfer',
    }),

    formatMoney(val) {
      if (val == null || isNaN(Number(val))) {
        return `${this.user?.symbol || ''}0.00`;
      }
      return `${this.user?.symbol || ''}${Number(val).toLocaleString(undefined, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`;
    },

    isPending(status) {
      return String(status || '').toLowerCase() === 'pending';
    },

    goToEdit() {
      if (this.user?.userID) {
        this.$router.push(`/admin/user/edit/${this.user.userID}`);
      }
    },

    toggleModal(state, transaction) {
      this.modal = state;
      if (state) this.transaction = transaction;
    },

    getColor(type) {
      const colors = {
        pending: 'warning',
        approved: 'secondary',
        completed: 'secondary',
        success: 'secondary',
        failed: 'error',
        declined: 'error',
        decline: 'error',
        ongoing: 'info',
      };
      return type ? colors[String(type).toLowerCase()] || 'grey' : 'grey';
    },

    async sendNotification(title, message) {
      await this.notificationFN({
        title,
        message,
        date: this.getDate('current'),
        id: '',
        to: [{ open: false, user: this.user }],
      });
    },

    async depositFN(type, payload) {
      const obj = { ...payload };
      const amount = this.formatMoney(payload.amount);
      obj.status = type === 'approve' ? 'success' : 'failed';
      await this.updateDeposit({ payload: obj, user: this.user });
      await this.sendNotification(
        'Online Deposit',
        type === 'approve'
          ? `Online Deposit of ${amount}`
          : `Online Deposit of ${amount} failed`
      );
    },

    async withdrawFN(type, payload) {
      const obj = { ...payload };
      const amount = this.formatMoney(payload.amount);
      obj.status = type === 'approve' ? 'approved' : 'declined';
      await this.updateWithdraw({ payload: obj, user: this.user });
      await this.sendNotification(
        'Online Withdrawal',
        type === 'approve'
          ? `Your withdrawal of ${amount} was successful`
          : `Your withdrawal of ${amount} was declined`
      );
    },

    async transferFN(type, payload) {
      const obj = { ...payload };
      const amount = this.formatMoney(payload.amount);
      obj.status = type === 'approve' ? 'approved' : 'declined';
      await this.updateTransfer({ payload: obj, user: this.user });
      await this.sendNotification(
        `${payload.method || ''} Transfer`,
        type === 'approve'
          ? `Your transfer of ${amount} was successful`
          : `Your transfer of ${amount} was declined`
      );
    },

    async loanFN(type, payload) {
      const obj = { ...payload };
      const amount = this.formatMoney(payload.amount);
      obj.status = type === 'approve' ? 'approved' : 'declined';
      await this.updateLoan({ payload: obj, user: this.user });
      await this.sendNotification(
        'Loan',
        type === 'approve'
          ? `Your Loan request of ${amount} was successful`
          : `Your Loan request of ${amount} was declined`
      );
    },

    verificationFN(type, doc, payload) {
      this.updateVerification({
        ...payload,
        status: type === 'approve' ? 'approved' : 'failed',
      });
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
.admin-user-page {
  min-height: 100%;
}

.min-width-0 {
  min-width: 0;
}

/* Header */
.user-header-card {
  background: #020D1F !important;
  border-radius: 16px !important;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.06);
}

.user-header-accent {
  height: 3px;
  background: linear-gradient(90deg, #2395ff, #062455);
}

.user-name {
  color: white;
  letter-spacing: -0.3px;
}

.user-email {
  color: rgba(255, 255, 255, 0.55);
}

.back-btn {
  background: rgba(255, 255, 255, 0.06) !important;
}

.edit-btn {
  text-transform: none !important;
  font-weight: 600 !important;
  border-radius: 10px !important;
}

.info-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
}

@media (min-width: 600px) {
  .info-grid {
    grid-template-columns: 1fr 1fr;
  }
}

.info-item {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.info-label {
  font-size: 0.7rem;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.45);
  text-transform: uppercase;
  letter-spacing: 0.4px;
}

.info-value {
  font-size: 0.9rem;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.9);
}

.password-mask {
  letter-spacing: 2px;
}

.balance-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

@media (min-width: 960px) {
  .balance-row {
    grid-template-columns: repeat(4, 1fr);
  }
}

.balance-card {
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 12px;
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.balance-label {
  font-size: 0.7rem;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.45);
  text-transform: uppercase;
  letter-spacing: 0.3px;
}

.balance-value {
  font-size: 1.05rem;
  font-weight: 700;
  color: #2395ff;
  letter-spacing: -0.3px;
}

/* Sections */
.section-card {
  background: #020D1F !important;
  border-radius: 14px !important;
  border: 1px solid rgba(255, 255, 255, 0.06);
  overflow: hidden;
}

.section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
  cursor: pointer;
  user-select: none;
  transition: background 0.15s ease;
}

.section-header:hover {
  background: rgba(255, 255, 255, 0.03);
}

.section-title {
  font-size: 0.95rem;
  font-weight: 600;
  color: white;
}

.section-body {
  padding: 0 20px 20px;
}

.detail-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 14px;
}

@media (min-width: 600px) {
  .detail-grid {
    grid-template-columns: 1fr 1fr;
  }
}

.detail-item {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.detail-label {
  font-size: 0.7rem;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.45);
  text-transform: uppercase;
  letter-spacing: 0.3px;
}

.detail-value {
  font-size: 0.9rem;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.9);
}

.empty-state {
  text-align: center;
  color: rgba(255, 255, 255, 0.4);
  font-size: 0.875rem;
  padding: 16px 0;
}

.blocked-banner {
  background: rgba(239, 68, 68, 0.15);
  border: 1px solid rgba(239, 68, 68, 0.3);
  border-radius: 10px;
  padding: 10px 16px;
  color: #fca5a5;
}

/* Trader */
.trader-card {
  background: #1a1d24 !important;
  border-radius: 14px !important;
  border: 1px solid rgba(255, 255, 255, 0.06);
}

.trader-label {
  font-size: 0.75rem;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.5);
  text-transform: uppercase;
  letter-spacing: 0.4px;
}

.trader-name {
  font-size: 1.05rem;
  font-weight: 700;
  color: white;
}

.trader-meta {
  font-size: 0.8rem;
  color: rgba(255, 255, 255, 0.55);
}

.trader-stats {
  gap: 24px;
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.stat-label {
  font-size: 0.7rem;
  color: rgba(255, 255, 255, 0.45);
  text-transform: uppercase;
}

.stat-value {
  font-size: 1.1rem;
  font-weight: 700;
  color: white;
  margin-top: 2px;
}

/* Tabs */
.tabs-wrapper {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  background: #020D1F;
  border-radius: 12px;
  padding: 8px;
  border: 1px solid rgba(255, 255, 255, 0.06);
}

.tab-btn {
  border: none;
  background: transparent;
  color: rgba(255, 255, 255, 0.55);
  font-size: 0.875rem;
  font-weight: 600;
  padding: 8px 16px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.15s ease;
}

.tab-btn:hover {
  color: white;
  background: rgba(255, 255, 255, 0.06);
}

.tab-btn--active {
  background: #2395ff !important;
  color: #0a0a0a !important;
}

/* Tables */
.admin-table {
  background: #020D1F !important;
  border-radius: 14px !important;
  border: 1px solid rgba(255, 255, 255, 0.06);
  overflow: hidden;
}

.table-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  padding: 16px 20px;
  background: #1a1d24;
}

.table-title {
  font-size: 0.95rem;
  font-weight: 700;
  color: white;
  text-transform: uppercase;
  letter-spacing: 0.3px;
}

.table-search {
  max-width: 240px;
}

.table-search >>> .v-input__slot {
  background: rgba(255, 255, 255, 0.05) !important;
  border-radius: 8px !important;
  min-height: 36px !important;
}

/* Verification */
.verification-card {
  background: #1a1d24 !important;
  border-radius: 14px !important;
  border: 1px solid rgba(255, 255, 255, 0.06);
  padding: 20px;
  height: 100%;
}
</style>