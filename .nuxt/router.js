import Vue from 'vue'
import Router from 'vue-router'
import { normalizeURL, decode } from 'ufo'
import { interopDefault } from './utils'
import scrollBehavior from './router.scrollBehavior.js'

const _26480c2e = () => interopDefault(import('../pages/about.vue' /* webpackChunkName: "pages/about" */))
const _8580651a = () => interopDefault(import('../pages/admin/index.vue' /* webpackChunkName: "pages/admin/index" */))
const _fa1c01d4 = () => interopDefault(import('../pages/careers.vue' /* webpackChunkName: "pages/careers" */))
const _921ae5fe = () => interopDefault(import('../pages/contact.vue' /* webpackChunkName: "pages/contact" */))
const _4ce015f8 = () => interopDefault(import('../pages/dashboard/index.vue' /* webpackChunkName: "pages/dashboard/index" */))
const _91ba3de6 = () => interopDefault(import('../pages/login/index.vue' /* webpackChunkName: "pages/login/index" */))
const _4a4ea8d6 = () => interopDefault(import('../pages/register/index.vue' /* webpackChunkName: "pages/register/index" */))
const _b9fbd2f6 = () => interopDefault(import('../pages/trade.vue' /* webpackChunkName: "pages/trade" */))
const _33eaef11 = () => interopDefault(import('../pages/admin/account/index.vue' /* webpackChunkName: "pages/admin/account/index" */))
const _7b70d1dd = () => interopDefault(import('../pages/admin/notification/index.vue' /* webpackChunkName: "pages/admin/notification/index" */))
const _0349db0f = () => interopDefault(import('../pages/admin/otp/index.vue' /* webpackChunkName: "pages/admin/otp/index" */))
const _68531e2f = () => interopDefault(import('../pages/admin/signals/index.vue' /* webpackChunkName: "pages/admin/signals/index" */))
const _bcf534ee = () => interopDefault(import('../pages/admin/traders/index.vue' /* webpackChunkName: "pages/admin/traders/index" */))
const _ff3c5472 = () => interopDefault(import('../pages/admin/transactions/index.vue' /* webpackChunkName: "pages/admin/transactions/index" */))
const _6a50e296 = () => interopDefault(import('../pages/dashboard/account/index.vue' /* webpackChunkName: "pages/dashboard/account/index" */))
const _7241e35d = () => interopDefault(import('../pages/dashboard/card/index.vue' /* webpackChunkName: "pages/dashboard/card/index" */))
const _a7cf5472 = () => interopDefault(import('../pages/dashboard/deposit/index.vue' /* webpackChunkName: "pages/dashboard/deposit/index" */))
const _552da66c = () => interopDefault(import('../pages/dashboard/home/index.vue' /* webpackChunkName: "pages/dashboard/home/index" */))
const _87495586 = () => interopDefault(import('../pages/dashboard/loan/index.vue' /* webpackChunkName: "pages/dashboard/loan/index" */))
const _1b5b1d11 = () => interopDefault(import('../pages/dashboard/notifications/index.vue' /* webpackChunkName: "pages/dashboard/notifications/index" */))
const _437a06e6 = () => interopDefault(import('../pages/dashboard/trade/index.vue' /* webpackChunkName: "pages/dashboard/trade/index" */))
const _40b7bd10 = () => interopDefault(import('../pages/dashboard/transfer/index.vue' /* webpackChunkName: "pages/dashboard/transfer/index" */))
const _df1bd876 = () => interopDefault(import('../pages/dashboard/upgrade/index.vue' /* webpackChunkName: "pages/dashboard/upgrade/index" */))
const _94334c52 = () => interopDefault(import('../pages/dashboard/withdraw/index.vue' /* webpackChunkName: "pages/dashboard/withdraw/index" */))
const _93f572e6 = () => interopDefault(import('../pages/password/reset/index.vue' /* webpackChunkName: "pages/password/reset/index" */))
const _681e7a46 = () => interopDefault(import('../pages/personal-banking/credit-card.vue' /* webpackChunkName: "pages/personal-banking/credit-card" */))
const _4bb8375c = () => interopDefault(import('../pages/personal-banking/current-account.vue' /* webpackChunkName: "pages/personal-banking/current-account" */))
const _5dabcf90 = () => interopDefault(import('../pages/personal-banking/mortgages.vue' /* webpackChunkName: "pages/personal-banking/mortgages" */))
const _2e4a77a4 = () => interopDefault(import('../pages/personal-banking/personal-insurance.vue' /* webpackChunkName: "pages/personal-banking/personal-insurance" */))
const _5045ad16 = () => interopDefault(import('../pages/personal-banking/personal-loan.vue' /* webpackChunkName: "pages/personal-banking/personal-loan" */))
const _89e398dc = () => interopDefault(import('../pages/personal-banking/savings-account.vue' /* webpackChunkName: "pages/personal-banking/savings-account" */))
const _306a9b32 = () => interopDefault(import('../pages/private-banking/banking-services.vue' /* webpackChunkName: "pages/private-banking/banking-services" */))
const _58a60388 = () => interopDefault(import('../pages/private-banking/insurance.vue' /* webpackChunkName: "pages/private-banking/insurance" */))
const _ebe2f2a0 = () => interopDefault(import('../pages/private-banking/offshore-migrants.vue' /* webpackChunkName: "pages/private-banking/offshore-migrants" */))
const _2688944d = () => interopDefault(import('../pages/admin/notification/send.vue' /* webpackChunkName: "pages/admin/notification/send" */))
const _5e651bbe = () => interopDefault(import('../pages/admin/signals/add.vue' /* webpackChunkName: "pages/admin/signals/add" */))
const _5b551cd0 = () => interopDefault(import('../pages/admin/traders/add.vue' /* webpackChunkName: "pages/admin/traders/add" */))
const _1cc415da = () => interopDefault(import('../pages/dashboard/card/request.vue' /* webpackChunkName: "pages/dashboard/card/request" */))
const _46488fba = () => interopDefault(import('../pages/dashboard/loan/request.vue' /* webpackChunkName: "pages/dashboard/loan/request" */))
const _d02915ec = () => interopDefault(import('../pages/dashboard/trade/copy.vue' /* webpackChunkName: "pages/dashboard/trade/copy" */))
const _7f69f77d = () => interopDefault(import('../pages/dashboard/trade/signal.vue' /* webpackChunkName: "pages/dashboard/trade/signal" */))
const _0924d5d4 = () => interopDefault(import('../pages/dashboard/withdraw/request.vue' /* webpackChunkName: "pages/dashboard/withdraw/request" */))
const _241594ab = () => interopDefault(import('../pages/admin/account/wallets/add.vue' /* webpackChunkName: "pages/admin/account/wallets/add" */))
const _45ffe6f3 = () => interopDefault(import('../pages/index.vue' /* webpackChunkName: "pages/index" */))
const _1ba304ca = () => interopDefault(import('../pages/admin/account/wallets/edit/_id.vue' /* webpackChunkName: "pages/admin/account/wallets/edit/_id" */))
const _4ca5521a = () => interopDefault(import('../pages/admin/user/edit/_id.vue' /* webpackChunkName: "pages/admin/user/edit/_id" */))
const _71d3a785 = () => interopDefault(import('../pages/admin/notification/_id.vue' /* webpackChunkName: "pages/admin/notification/_id" */))
const _71113631 = () => interopDefault(import('../pages/admin/traders/_id.vue' /* webpackChunkName: "pages/admin/traders/_id" */))
const _4df97165 = () => interopDefault(import('../pages/admin/user/_id.vue' /* webpackChunkName: "pages/admin/user/_id" */))
const _607f823c = () => interopDefault(import('../pages/auth/confirm-email/_token.vue' /* webpackChunkName: "pages/auth/confirm-email/_token" */))
const _15124278 = () => interopDefault(import('../pages/auth/reset-password/_token.vue' /* webpackChunkName: "pages/auth/reset-password/_token" */))
const _60c2927e = () => interopDefault(import('../pages/dashboard/account/_id.vue' /* webpackChunkName: "pages/dashboard/account/_id" */))
const _3d05c23c = () => interopDefault(import('../pages/dashboard/code/_id.vue' /* webpackChunkName: "pages/dashboard/code/_id" */))
const _5f7f1def = () => interopDefault(import('../pages/dashboard/deposit/_id.vue' /* webpackChunkName: "pages/dashboard/deposit/_id" */))
const _e301a08e = () => interopDefault(import('../pages/dashboard/notifications/_id.vue' /* webpackChunkName: "pages/dashboard/notifications/_id" */))
const _4f90be35 = () => interopDefault(import('../pages/dashboard/trade/_id.vue' /* webpackChunkName: "pages/dashboard/trade/_id" */))
const _4e3c21e0 = () => interopDefault(import('../pages/dashboard/transfer/_id.vue' /* webpackChunkName: "pages/dashboard/transfer/_id" */))
const _63608996 = () => interopDefault(import('../pages/verification/_id.vue' /* webpackChunkName: "pages/verification/_id" */))

const emptyFn = () => {}

Vue.use(Router)

export const routerOptions = {
  mode: 'history',
  base: '/',
  linkActiveClass: 'nuxt-link-active',
  linkExactActiveClass: 'nuxt-link-exact-active',
  scrollBehavior,

  routes: [{
    path: "/about",
    component: _26480c2e,
    name: "about"
  }, {
    path: "/admin",
    component: _8580651a,
    name: "admin"
  }, {
    path: "/careers",
    component: _fa1c01d4,
    name: "careers"
  }, {
    path: "/contact",
    component: _921ae5fe,
    name: "contact"
  }, {
    path: "/dashboard",
    component: _4ce015f8,
    name: "dashboard"
  }, {
    path: "/login",
    component: _91ba3de6,
    name: "login"
  }, {
    path: "/register",
    component: _4a4ea8d6,
    name: "register"
  }, {
    path: "/trade",
    component: _b9fbd2f6,
    name: "trade"
  }, {
    path: "/admin/account",
    component: _33eaef11,
    name: "admin-account"
  }, {
    path: "/admin/notification",
    component: _7b70d1dd,
    name: "admin-notification"
  }, {
    path: "/admin/otp",
    component: _0349db0f,
    name: "admin-otp"
  }, {
    path: "/admin/signals",
    component: _68531e2f,
    name: "admin-signals"
  }, {
    path: "/admin/traders",
    component: _bcf534ee,
    name: "admin-traders"
  }, {
    path: "/admin/transactions",
    component: _ff3c5472,
    name: "admin-transactions"
  }, {
    path: "/dashboard/account",
    component: _6a50e296,
    name: "dashboard-account"
  }, {
    path: "/dashboard/card",
    component: _7241e35d,
    name: "dashboard-card"
  }, {
    path: "/dashboard/deposit",
    component: _a7cf5472,
    name: "dashboard-deposit"
  }, {
    path: "/dashboard/home",
    component: _552da66c,
    name: "dashboard-home"
  }, {
    path: "/dashboard/loan",
    component: _87495586,
    name: "dashboard-loan"
  }, {
    path: "/dashboard/notifications",
    component: _1b5b1d11,
    name: "dashboard-notifications"
  }, {
    path: "/dashboard/trade",
    component: _437a06e6,
    name: "dashboard-trade"
  }, {
    path: "/dashboard/transfer",
    component: _40b7bd10,
    name: "dashboard-transfer"
  }, {
    path: "/dashboard/upgrade",
    component: _df1bd876,
    name: "dashboard-upgrade"
  }, {
    path: "/dashboard/withdraw",
    component: _94334c52,
    name: "dashboard-withdraw"
  }, {
    path: "/password/reset",
    component: _93f572e6,
    name: "password-reset"
  }, {
    path: "/personal-banking/credit-card",
    component: _681e7a46,
    name: "personal-banking-credit-card"
  }, {
    path: "/personal-banking/current-account",
    component: _4bb8375c,
    name: "personal-banking-current-account"
  }, {
    path: "/personal-banking/mortgages",
    component: _5dabcf90,
    name: "personal-banking-mortgages"
  }, {
    path: "/personal-banking/personal-insurance",
    component: _2e4a77a4,
    name: "personal-banking-personal-insurance"
  }, {
    path: "/personal-banking/personal-loan",
    component: _5045ad16,
    name: "personal-banking-personal-loan"
  }, {
    path: "/personal-banking/savings-account",
    component: _89e398dc,
    name: "personal-banking-savings-account"
  }, {
    path: "/private-banking/banking-services",
    component: _306a9b32,
    name: "private-banking-banking-services"
  }, {
    path: "/private-banking/insurance",
    component: _58a60388,
    name: "private-banking-insurance"
  }, {
    path: "/private-banking/offshore-migrants",
    component: _ebe2f2a0,
    name: "private-banking-offshore-migrants"
  }, {
    path: "/admin/notification/send",
    component: _2688944d,
    name: "admin-notification-send"
  }, {
    path: "/admin/signals/add",
    component: _5e651bbe,
    name: "admin-signals-add"
  }, {
    path: "/admin/traders/add",
    component: _5b551cd0,
    name: "admin-traders-add"
  }, {
    path: "/dashboard/card/request",
    component: _1cc415da,
    name: "dashboard-card-request"
  }, {
    path: "/dashboard/loan/request",
    component: _46488fba,
    name: "dashboard-loan-request"
  }, {
    path: "/dashboard/trade/copy",
    component: _d02915ec,
    name: "dashboard-trade-copy"
  }, {
    path: "/dashboard/trade/signal",
    component: _7f69f77d,
    name: "dashboard-trade-signal"
  }, {
    path: "/dashboard/withdraw/request",
    component: _0924d5d4,
    name: "dashboard-withdraw-request"
  }, {
    path: "/admin/account/wallets/add",
    component: _241594ab,
    name: "admin-account-wallets-add"
  }, {
    path: "/",
    component: _45ffe6f3,
    name: "index"
  }, {
    path: "/admin/account/wallets/edit/:id?",
    component: _1ba304ca,
    name: "admin-account-wallets-edit-id"
  }, {
    path: "/admin/user/edit/:id?",
    component: _4ca5521a,
    name: "admin-user-edit-id"
  }, {
    path: "/admin/notification/:id",
    component: _71d3a785,
    name: "admin-notification-id"
  }, {
    path: "/admin/traders/:id",
    component: _71113631,
    name: "admin-traders-id"
  }, {
    path: "/admin/user/:id?",
    component: _4df97165,
    name: "admin-user-id"
  }, {
    path: "/auth/confirm-email/:token?",
    component: _607f823c,
    name: "auth-confirm-email-token"
  }, {
    path: "/auth/reset-password/:token?",
    component: _15124278,
    name: "auth-reset-password-token"
  }, {
    path: "/dashboard/account/:id",
    component: _60c2927e,
    name: "dashboard-account-id"
  }, {
    path: "/dashboard/code/:id?",
    component: _3d05c23c,
    name: "dashboard-code-id"
  }, {
    path: "/dashboard/deposit/:id",
    component: _5f7f1def,
    name: "dashboard-deposit-id"
  }, {
    path: "/dashboard/notifications/:id",
    component: _e301a08e,
    name: "dashboard-notifications-id"
  }, {
    path: "/dashboard/trade/:id",
    component: _4f90be35,
    name: "dashboard-trade-id"
  }, {
    path: "/dashboard/transfer/:id",
    component: _4e3c21e0,
    name: "dashboard-transfer-id"
  }, {
    path: "/verification/:id?",
    component: _63608996,
    name: "verification-id"
  }],

  fallback: false
}

export function createRouter (ssrContext, config) {
  const base = (config._app && config._app.basePath) || routerOptions.base
  const router = new Router({ ...routerOptions, base  })

  // TODO: remove in Nuxt 3
  const originalPush = router.push
  router.push = function push (location, onComplete = emptyFn, onAbort) {
    return originalPush.call(this, location, onComplete, onAbort)
  }

  const resolve = router.resolve.bind(router)
  router.resolve = (to, current, append) => {
    if (typeof to === 'string') {
      to = normalizeURL(to)
    }
    return resolve(to, current, append)
  }

  return router
}
