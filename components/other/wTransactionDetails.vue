<template>
  <div>
    <v-dialog
      v-model="modal"
      persistent
      width="500"
      :fullscreen="$vuetify.breakpoint.xsOnly"
    >
      <v-card :tile="$vuetify.breakpoint.xsOnly" class="py-2 rounded-sm-lg">
        <v-card-title class="font-weight-medium text-h6 py-4">
          {{ transaction && transaction.title }}
          <v-spacer />
          <v-icon color="dark" @click="close()"> mdi-close </v-icon>
        </v-card-title>
        <v-divider :class="getColor(transaction && transaction.status)" />
        <v-card-text class="">
          <!-- <v-row v-if="user && user.role !== 'admin'" no-gutters class="py-2">
            <v-col
              v-if="transaction && transaction.code < 3"
              cols="12"
              class="error pa-2 white--text d-flex align-center rounded-lg"
            >
              <span>
                {{ transaction && transaction.code && title[transaction.code] }}
                is required
              </span>
              <v-spacer></v-spacer>
              <v-btn
                depressed
                small
                class="text-caption font-weight-normal rounded-lg"
                @click="
                  $router.push(
                    `/dashboard/code/${transaction.id}?type=${transaction.category}`
                  )
                "
                color="white"
              >
                Proceed
              </v-btn>
            </v-col>
          </v-row> -->
          <v-row v-if="user && user.role === 'admin'" no-gutters class="py-2">
            <v-col cols="4" class="py-1"> User </v-col>
            <v-col
              cols="8"
              class="py-1 text-right text-subtitle-2 text-capitalize"
            >
              {{ getClient && getClient.name }}
            </v-col>
          </v-row>
          <v-divider v-if="user && user.role === 'admin'" />
          <v-row no-gutters class="py-2">
            <v-col cols="4" class="py-1"> Reference </v-col>
            <v-col cols="8" class="py-1 text-right text-subtitle-2">
              {{ transaction && transaction.id }}
            </v-col>
          </v-row>
          <v-divider />
          <v-row no-gutters class="py-2">
            <v-col cols="4" class="py-1"> Amount </v-col>
            <v-col cols="8" class="py-1 text-right text-subtitle-2">
              {{
                user && user.role == "admin"
                  ? getClient && getClient.symbol
                  : user && user.symbol
              }}{{ transaction && transaction.amount | currency }}
            </v-col>
          </v-row>
          <v-row
            v-if="transaction && transaction.type == 'loan'"
            no-gutters
            class="py-2"
          >
            <v-col cols="4" class="py-1"> Monthly Payment </v-col>
            <v-col cols="8" class="py-1 text-right text-subtitle-2">
              {{ currency
              }}{{ transaction && transaction.monthlyPayment | currency }}
            </v-col>
          </v-row>

          <!-- /// Transfer  -->
          <v-divider v-if="transaction && transaction.category == 'transfer'" />
          <v-row
            v-if="transaction && transaction.category == 'transfer'"
            no-gutters
            class="py-2"
          >
            <v-col cols="4" class="py-1"> Beneficiary Bank </v-col>
            <v-col
              cols="8"
              class="py-1 text-right text-subtitle-2 text-capitalize"
            >
              {{
                transaction &&
                transaction.beneficiary &&
                transaction.beneficiary.bank
              }}
            </v-col>
          </v-row>
          <v-divider v-if="transaction && transaction.category == 'transfer'" />
          <v-row
            v-if="transaction && transaction.category == 'transfer'"
            no-gutters
            class="py-2"
          >
            <v-col cols="4" class="py-1"> Beneficiary Acc Name </v-col>
            <v-col
              cols="8"
              class="py-1 text-right text-subtitle-2 text-capitalize"
            >
              {{
                transaction &&
                transaction.beneficiary &&
                transaction.beneficiary.accName
              }}
            </v-col>
          </v-row>
          <v-divider v-if="transaction && transaction.category == 'transfer'" />
          <v-row
            v-if="transaction && transaction.category == 'transfer'"
            no-gutters
            class="py-2"
          >
            <v-col cols="4" class="py-1"> Beneficiary Acc Number </v-col>
            <v-col
              cols="8"
              class="py-1 text-right text-subtitle-2 text-capitalize"
            >
              {{
                transaction &&
                transaction.beneficiary &&
                transaction.beneficiary.accNumber
              }}
            </v-col>
          </v-row>
          <v-divider
            v-if="
              transaction &&
              transaction.category == 'transfer' &&
              transaction.routingNumber
            "
          />
          <v-row
            v-if="
              transaction &&
              transaction.category == 'transfer' &&
              transaction.routingNumber
            "
            no-gutters
            class="py-2"
          >
            <v-col cols="4" class="py-1"> Routing Number </v-col>
            <v-col
              cols="8"
              class="py-1 text-right text-subtitle-2 text-capitalize"
            >
              {{ transaction && transaction.routingNumber }}
            </v-col>
          </v-row>
          <v-divider
            v-if="
              transaction &&
              transaction.category == 'transfer' &&
              transaction.swiftCode
            "
          />
          <v-row
            v-if="
              transaction &&
              transaction.category == 'transfer' &&
              transaction.swiftCode
            "
            no-gutters
            class="py-2"
          >
            <v-col cols="4" class="py-1"> Swift Code </v-col>
            <v-col
              cols="8"
              class="py-1 text-right text-subtitle-2 text-capitalize"
            >
              {{ transaction && transaction.swiftCode }}
            </v-col>
          </v-row>
          <v-divider
            v-if="
              transaction &&
              transaction.category == 'transfer' &&
              transaction.country
            "
          />
          <v-row
            v-if="
              transaction &&
              transaction.category == 'transfer' &&
              transaction.country
            "
            no-gutters
            class="py-2"
          >
            <v-col cols="4" class="py-1"> Country </v-col>
            <v-col
              cols="8"
              class="py-1 text-right text-subtitle-2 text-capitalize"
            >
              {{ transaction && transaction.country }}
            </v-col>
          </v-row>
          <v-divider
            v-if="
              transaction &&
              transaction.category == 'transfer' &&
              transaction.method
            "
          />
          <v-row
            v-if="
              transaction &&
              transaction.category == 'transfer' &&
              transaction.method
            "
            no-gutters
            class="py-2"
          >
            <v-col cols="4" class="py-1"> Transfer Type </v-col>
            <v-col
              cols="8"
              class="py-1 text-right text-subtitle-2 text-capitalize"
            >
              {{ transaction && transaction.method }}
            </v-col>
          </v-row>
          <v-divider v-if="transaction && transaction.sendersBank" />
          <v-row
            v-if="transaction && transaction.sendersBank"
            no-gutters
            class="py-2"
          >
            <v-col cols="4" class="py-1"> Sender Bank </v-col>
            <v-col
              cols="8"
              class="py-1 text-right text-subtitle-2 text-capitalize"
            >
              {{ transaction && transaction.sendersBank }}
            </v-col>
          </v-row>
          <v-divider v-if="transaction && transaction.sendersName" />
          <v-row
            v-if="transaction && transaction.sendersName"
            no-gutters
            class="py-2"
          >
            <v-col cols="4" class="py-1"> Sender </v-col>
            <v-col
              cols="8"
              class="py-1 text-right text-subtitle-2 text-capitalize"
            >
              {{ transaction && transaction.sendersName }}
            </v-col>
          </v-row>

          <v-divider />
          <v-row no-gutters class="py-2">
            <v-col cols="4" class="py-1"> Status </v-col>
            <v-col
              cols="8"
              class="py-1 text-right text-subtitle-2 text-capitalize"
            >
              <v-chip
                label
                small
                :color="`${getColor(transaction && transaction.status)}`"
              >
                {{ transaction && transaction.status }}
              </v-chip>
            </v-col>
          </v-row>
          <v-divider />
          <v-row no-gutters class="py-2">
            <v-col cols="4" class="py-1"> Type </v-col>
            <v-col
              cols="8"
              class="py-1 text-right text-subtitle-2 text-capitalize"
            >
              <span
                :color="`${getColor(transaction && transaction.type)}--text`"
                class=""
              >
                {{ transaction && transaction.type }}
              </span>
            </v-col>
          </v-row>
          <v-divider
            v-if="
              transaction &&
              (transaction.category == 'deposit' ||
                transaction.category == 'withdraw') &&
              transaction.method
            "
          />
          <!-- Withdrawal Payment Methods -->
          <v-row
            v-if="
              transaction &&
              (transaction.category == 'deposit' ||
                transaction.category == 'withdraw') &&
              transaction.method
            "
            no-gutters
            class="py-2"
          >
            <v-col cols="4" class="py-1"> Payment Method </v-col>
            <v-col
              cols="8"
              class="py-1 text-right text-subtitle-2 text-capitalize"
            >
              {{ transaction && transaction.method }}
            </v-col>
          </v-row>
          <!-- Paypal Withdrawal Method -->
          <v-divider v-if="transaction && transaction.method" />
          <v-row
            v-if="transaction && transaction.method === 'Paypal'"
            no-gutters
            class="py-2"
          >
            <v-col cols="4" class="py-1"> Paypal Address </v-col>
            <v-col
              cols="8"
              class="py-1 text-right text-subtitle-2 text-capitalize"
            >
              {{ transaction && transaction.paypalAddress }}
            </v-col>
          </v-row>
          <v-divider v-if="transaction && transaction.method === 'Paypal'" />
          <v-row
            v-if="transaction && transaction.method === 'Cash App'"
            no-gutters
            class="py-2"
          >
            <v-col cols="4" class="py-1"> Cash App Tag </v-col>
            <v-col
              cols="8"
              class="py-1 text-right text-subtitle-2 text-capitalize"
            >
              {{ transaction && transaction.cashAppTag }}
            </v-col>
          </v-row>
          <v-divider v-if="transaction && transaction.method === 'Cash App'" />

          <!-- Bank Transfer Withdrawal Method -->
          <v-row
            v-if="transaction && transaction.method === 'Bank Transfer'"
            no-gutters
            class="py-2"
          >
            <v-col cols="4" class="py-1"> Bank Name </v-col>
            <v-col
              cols="8"
              class="py-1 text-right text-subtitle-2 text-capitalize"
            >
              {{ transaction && transaction.bank }}
            </v-col>
          </v-row>
          <v-divider
            v-if="transaction && transaction.method === 'Bank Transfer'"
          />

          <!-- Bank Transfer Withdrawal Method -->
          <v-row
            v-if="transaction && transaction.method === 'Bank Transfer'"
            no-gutters
            class="py-2"
          >
            <v-col cols="4" class="py-1"> Account Name </v-col>
            <v-col
              cols="8"
              class="py-1 text-right text-subtitle-2 text-capitalize"
            >
              {{ transaction && transaction.accName }}
            </v-col>
          </v-row>
          <v-divider
            v-if="transaction && transaction.method === 'Bank Transfer'"
          />

          <!-- Bank Transfer Withdrawal Method -->
          <v-row
            v-if="transaction && transaction.method === 'Bank Transfer'"
            no-gutters
            class="py-2"
          >
            <v-col cols="4" class="py-1"> Account Number </v-col>
            <v-col
              cols="8"
              class="py-1 text-right text-subtitle-2 text-capitalize"
            >
              {{ transaction && transaction.accNumber }}
            </v-col>
          </v-row>
          <v-divider
            v-if="transaction && transaction.method === 'Bank Transfer'"
          />

          <!-- Other Withdrawal Methods -->
          <v-row
            v-if="
              (transaction &&
                transaction.method !== 'Paypal' &&
                transaction.method !== 'Cash App' &&
                transaction.method !== 'Bank Transfer' &&
                transaction.type === 'deposit') ||
              transaction.type === 'withdraw'
            "
            no-gutters
            class="py-2"
          >
            <v-col cols="4" class="py-1">
              {{ transaction && transaction.method }} Address
            </v-col>
            <v-col
              cols="8"
              class="py-1 text-right text-subtitle-2 text-capitalize"
            >
              {{ transaction && transaction.wallet }}
            </v-col>
          </v-row>
          <v-divider
            v-if="
              transaction &&
              transaction.method !== 'Paypal' &&
              transaction.method !== 'Cash App Tag' &&
              transaction.method !== 'Bank Transfer'
            "
          />
          <v-row no-gutters class="py-2">
            <v-col cols="4" class="py-1"> Date </v-col>
            <v-col cols="8" class="py-1 text-right text-subtitle-2">
              {{ transaction && transaction.date }}
            </v-col>
          </v-row>
          <v-divider />
          <v-row
            v-if="transaction && transaction.message"
            no-gutters
            class="py-2"
          >
            <v-col cols="4" class="py-1"> Message </v-col>
            <v-col cols="8" class="py-1 text-right text-subtitle-2">
              {{ transaction && transaction.message }}
            </v-col>
          </v-row>
          <v-divider />
          <v-row no-gutters class="py-2">
            <v-col cols="4" class="py-1"> Description </v-col>
            <v-col cols="8" class="py-1 text-right text-subtitle-2">
              {{ transaction && transaction.description }}
            </v-col>

            <!-- added payment proof here -->
            <VCol
              cols="12"
              class="text-center my-7"
              v-if="transaction.photoURL && user && user.role == 'admin'"
            >
              Proof Of payment (wait until the picture loads)
            </VCol>

            <VCol
              cols="12"
              v-if="transaction.photoURL && user && user.role == 'admin'"
            >
              <VCard flat>
                <v-img
                  :src="transaction.photoURL"
                  contain
                  width="300"
                  class="mx-auto text-center"
                ></v-img>
              </VCard>
            </VCol>
          </v-row>
          <!-- <v-divider /> -->
          <v-row no-gutters class="mt-4 d-block d-md-none">
            <v-col cols="12" class="d-flex">
              <v-spacer />
              <v-btn
                depressed
                large
                color="secondary "
                class="text-subtitle-2 font-weight-normal rounded-lg"
                @click="close()"
              >
                Okay
              </v-btn>
            </v-col>
          </v-row>
        </v-card-text>
      </v-card>
    </v-dialog>
  </div>
</template>

<script>
import { mapGetters } from "vuex";
export default {
  name: "TransactionDetails",
  filters: {
    currency(val) {
      if (val) {
        val = parseFloat(val);
        return val.toLocaleString();
      } else {
      }
    },
  },
  props: {
    modal: {
      type: Boolean,
      default: false,
    },
    toggle: Function,
    transaction: {
      type: Object,
      default: () => ({
        id: "nill",
        reference: "nill",
        response: "nill",
        type: "nill",
        status: "nill",
        shortDescription: "nill",
        longDescription: "nill",
        amount: "nill",
        balance: "nill",
        date: "nill",
      }),
    },
  },
  data: () => ({
    title: {
      1: "Bank Charges OTP CODE",
      2: "Foreign Transaction OTP CODE",
    },
  }),
  computed: {
    ...mapGetters({
      user: "authentication/getUser",
      state: "controller/getState",
      getUserByID: "admin/getUserByID",
    }),

    getClient() {
      const userID = this.$route.params.id;
      const user = this.getUserByID(userID);
      console.log("User", user);
      return user;
    },
    currency() {
      const arr = this.state("currency");
      let currency;
      if (this.user) {
        arr &&
          arr.forEach((el) => {
            if (
              this.user &&
              this.user.currency.toLowerCase() === el.name.toLowerCase()
            ) {
              currency = el.symbol;
            }
          });
      } else {
        currency = "$";
      }
      return currency;
    },
  },
  methods: {
    getColor(type) {
      if (type) {
        const obj = {
          pending: "warning",
          success: "success",
          fail: "error",
          decline: "error",
          declined: "error",
          approved: "secondary",
          ongoing: "info",
          processing: "info",
          completed: "secondary",
          hold: "secondary",
        };

        return obj[type ? type.toLowerCase() : ""];
      }
    },

    close() {
      this.toggle(null, false);
    },
    rateAmount(payload) {
      console.log(this.user);
      const arr = this.state("currency");
      let amount;
      if (this.user) {
        arr &&
          arr.forEach((el) => {
            if (
              this.user &&
              this.user.currency.toLowerCase() === el.name.toLowerCase()
            ) {
              amount = parseFloat(parseFloat(payload) / el.rate);
            }
          });
      } else {
        amount = payload;
      }

      console.log(amount);
      return amount;
    },
  },
};
</script>

<style></style>
