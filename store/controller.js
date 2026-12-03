import { auth, db, storage } from "@/services/firebase";
import {
  getCardMail,
  getDepositMail,
  getTransactionEmailHTML,
  getTransferMail,
  getWithdrawMail,
} from "../services/allMailTemplate";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import {
  doc,
  setDoc,
  orderBy,
  addDoc,
  collection,
  updateDoc,
  getDoc,
  query,
  where,
  getDocs,
} from "firebase/firestore";

import emailjs from "emailjs-com";
import {
  notifyAdminActivity,
  notifyAdminVerification,
} from "~/services/emailjsTemplate";

export const state = () => ({
  activePage: "Dashboard",

  loading: {
    deposit: false,
    withdraw: false,
    investment: false,
    copy: false,
    signal: false,
    upload: false,
    currency: false,
    linkedwallet: false,
    trader: false,
    verify: false,
    loan: false,
    transfer: false,
    card: false,
    transaction: false,
  },

  alert: {
    is: false,
    type: "",
    message: "",
    title: "",
    persistence: false,
  },

  uploadID: "",

  deposits: [],
  withdraws: [],
  loans: [],
  transfers: [],
  cards: [],
  investments: [],
  linkedwallets: [],
  verifications: [],
  uploads: [],
  currency: [],
});

export const getters = {
  getState: (state) => (payload) => {
    return state[payload];
  },

  getAlert(state) {
    return state.alert;
  },

  getActivePage(state) {
    return state.activePage;
  },

  getLoading(state) {
    return state.loading;
  },
};

export const mutations = {
  setState(state, { type, value }) {
    state[type] = value;
  },

  setActivePage(state, active) {
    state.activePage = active;
  },

  setAlert(state, alert) {
    state.alert = alert;
  },
  setLoading(state, { type, is }) {
    state.loading.all = is;
    state.loading[type] = is;
  },
};

export const actions = {
  // Alert
  initAlert({ commit }, { is, type, timer, persistence, title, message }) {
    if (typeof persistence === "undefined") {
      persistence = false;
    }
    if (typeof timer === "undefined") {
      timer = null;
    }
    commit("setAlert", { is, type, title, timer, persistence, message });
  },

  async initCurrency({ commit, dispatch }) {
    try {
      const q = query(collection(db, "currency"));
      const arr = [];

      const querySnapshot = await getDocs(q);
      querySnapshot.forEach((doc) => {
        // doc.data() is never undefined for query doc snapshots
        arr.push(doc.data());
      });

      // console.log("Currencies", arr);
      commit("setState", { type: "currency", value: arr });
    } catch (error) {
      console.log(error.message);

      dispatch("initAlert", {
        is: true,
        type: "error",
        message: error.message,
      });
    }
  },

  async copyTraderFN({ commit, dispatch }, payload) {
    commit("setLoading", { type: "trader", is: true });
    try {
      const user = await auth.currentUser;

      const ref = doc(db, "users", user.uid);
      await updateDoc(ref, payload)
        .then(() => {
          dispatch(
            "controller/initAlert",
            {
              is: true,
              persistence: true,
              type: "success",
              message: `You have successfully coppied ${payload.name} `,
            },
            { root: true }
          );
        })
        .catch((error) => {
          console.log(error.message);
          dispatch("initAlert", {
            is: true,
            type: "error",
            persistence: true,
            message: error.message,
          });
        });

      commit("setLoading", { type: "trader", is: false });

      dispatch("initAlert", {
        is: true,
        type: "success",
        message: `You have successfully coppied ${payload.name}`,
      });
      console.log("Document written with ID: ", docRef.id);
    } catch (error) {
      commit("setLoading", { type: "trader", is: false });
      dispatch("initAlert", {
        is: true,
        type: "error",
        message: error.message,
      });
    }
  },

  async initVerification({ commit, dispatch }) {
    commit("setLoading", { type: "verify", is: true });
    try {
      const user = await auth.currentUser;
      const q = query(
        collection(db, "verification"),
        where("userID", "==", user.uid)
      );

      const arr = [];

      const querySnapshot = await getDocs(q);
      querySnapshot.forEach((doc) => {
        // doc.data() is never undefined for query doc snapshots
        arr.push(doc.data());
      });

      // console.log("verifications", arr);

      commit("setLoading", { type: "verify", is: false });

      commit("setState", { type: "verifications", value: arr });
    } catch (error) {
      commit("setLoading", { type: "verify", is: false });
      // dispatch("initAlert", {
      //   is: true,
      //   type: "error",
      //   message: error.message,
      // });
    }
  },

  async verificationFN({ commit, dispatch, rootState }, payload) {
    commit("setLoading", { type: "verify", is: true });
    const user = rootState.authentication.user;
    try {
      let back, front, photo;
      if (payload.doc.toLowerCase() === "identity") {
        back = await dispatch("uploadPhoto", payload.back);
        front = await dispatch("uploadPhoto", payload.front);
        payload.back = back;
        payload.front = front;
      } else if (payload.doc.toLowerCase() === "selfie") {
        photo = await dispatch("uploadPhoto", payload.photo);
        payload.photo = photo;
      }

      const docID = `${payload.userID}-${payload.doc}`;
      setDoc(doc(db, "verification", docID), payload);

      await dispatch("updateTransactionID", { col: "verification", id: docID });

      commit("setLoading", { type: "verify", is: false });

      dispatch("initAlert", {
        is: true,
        type: "success",
        message: `${payload.doc} uploaded successfully, awaiting approval`,
      });

      await dispatch("initVerification");

      notifyAdminVerification({
        name: user && user.name,
        email: user && user.email,
        type: payload.doc,
      });

      this.$router.go(-1);
      console.log("Document written with ID: ", docRef.id);
    } catch (error) {
      commit("setLoading", { type: "verify", is: false });
      dispatch("initAlert", {
        is: true,
        type: "error",
        message: error.message,
      });
    }
  },

  async linkedwalletFN({ commit, dispatch }, payload) {
    commit("setLoading", { type: "linkedwallet", is: true });
    try {
      const docRef = await addDoc(collection(db, "linkedwallet"), payload);
      await dispatch("updateTransactionID", {
        col: "linkedwallet",
        id: docRef.id,
      });

      commit("setLoading", { type: "linkedwallet", is: false });
      await dispatch("initLinkedwallets");
      dispatch("initAlert", {
        is: true,
        type: "success",
        message: "Wallet added successfully, awaiting approval",
      });
      console.log("Document written with ID: ", docRef.id);
    } catch (error) {
      commit("setLoading", { type: "linkedwallet", is: false });
      dispatch("initAlert", {
        is: true,
        type: "error",
        message: error.message,
      });
    }
  },

  async initLinkedwallets({ commit, dispatch }) {
    commit("setLoading", { type: "linkedwallet", is: true });
    try {
      const user = await auth.currentUser;
      const q = query(
        collection(db, "linkedwallet"),
        where("userID", "==", user.uid)
      );

      const arr = [];

      const querySnapshot = await getDocs(q);
      querySnapshot.forEach((doc) => {
        // doc.data() is never undefined for query doc snapshots
        arr.push(doc.data());
      });

      // console.log("linkedwallets", arr);

      commit("setLoading", { type: "linkedwallet", is: false });

      commit("setState", { type: "linkedwallets", value: arr });
    } catch (error) {
      commit("setLoading", { type: "linkedwallet", is: false });
      // dispatch("initAlert", {
      //   is: true,
      //   type: "error",
      //   message: error.message,
      // });
    }
  },

  async depositFN({ commit, dispatch }, payload) {
    commit("setLoading", { type: "deposit", is: true });

    try {
      const currentUser = payload.user;
      //Upload Proof
      const photoURL = await dispatch("uploadPhoto", payload.photo);
      delete payload.photo;
      delete payload.user;

      payload.photoURL = photoURL;

      const docRef = await addDoc(collection(db, "deposit"), payload);
      await dispatch("updateTransactionID", { col: "deposit", id: docRef.id });
      commit("setLoading", { type: "deposit", is: false });
      await dispatch("initDeposits");
      dispatch("initAlert", {
        is: true,
        type: "success",
        message: "Deposit submitted successfully, awaiting approval",
      });

      // emailjs
      //   .send(
      //     "service_0iuziwr",
      //     "template_bj74vig",
      //     {
      //       title: "Deposit Notification",
      //       email: currentUser.email,
      //       message: `Dear ${currentUser.name},
      //     Greetings from Finallex! We hope this message finds you well. We are delighted to inform you that your recent deposit of ${
      //       currentUser.symbol
      //     }${payload.amount.toLocaleString()}.00 has been acknowledged and would be processed throughly.

      //     Transaction Details:
      //     Deposit Amount: ${
      //       currentUser.symbol
      //     }${payload.amount.toLocaleString()}.00
      //     Deposit Date: ${payload.date}
      //     Deposit Method: ${payload.wallet}

      //     As always, our team remains dedicated to safeguarding your assets and delivering the highest level of customer satisfaction. Should you have any questions regarding this deposit or require further assistance, please don't hesitate to contact our friendly customer support team at support@finallex.online. We are here to address your concerns and provide you with a hassle-free appingg experience.

      //     Thank you for entrusting us with your financial needs. We are committed to being your reliable partner in your financial journey.

      //     Best regards,
      //     ${currentUser.name},
      //     Finallex
      //     You can contact us via our email support@finallex.online`,
      //     },
      //     "4LNfPQW_pd0VioGkT"
      //   )
      //   .then(() => {
      //     // console.log("Deposit notification email has been sent to user");
      //   })
      //   .catch((err) => {
      //     console.log(err.code, "is the problem from the emailjs");
      //   });

      notifyAdminActivity({
        title: `Deposit Notification`,
        email: "support@finallex.online",
        message: `Online Deposit request of ${payload.amount.toLocaleString()} from,
                  Name: ${currentUser.name}, Email: ${currentUser.email}`,
        link: "https://finallex.online/admin",
        linkName: "visit admin panel",
      });

      this.$router.go(-1);
      console.log("Document written with ID: ", docRef.id);
    } catch (error) {
      commit("setLoading", { type: "deposit", is: false });
      dispatch("initAlert", {
        is: true,
        type: "error",
        message: error.message,
      });
    }
  },

  async initDeposits({ commit, dispatch }) {
    commit("setLoading", { type: "deposit", is: true });
    try {
      const user = await auth.currentUser;
      const q = query(
        collection(db, "deposit"),
        where("userID", "==", user.uid)
      );

      const arr = [];

      const querySnapshot = await getDocs(q);
      querySnapshot.forEach((doc) => {
        // doc.data() is never undefined for query doc snapshots
        arr.push(doc.data());
      });

      // console.log("Deposits", arr);

      commit("setLoading", { type: "deposit", is: false });

      commit("setState", { type: "deposits", value: arr });
    } catch (error) {
      commit("setLoading", { type: "deposit", is: false });
      // dispatch("initAlert", {
      //   is: true,
      //   type: "error",
      //   message: error.message,
      // });
    }
  },

  async investmentFN({ commit, dispatch }, payload) {
    commit("setLoading", { type: "investment", is: true });
    try {
      const docRef = await addDoc(collection(db, "investment"), payload);

      await dispatch("updateTransactionID", {
        col: "investment",
        id: docRef.id,
      });

      //deduct amount from user wallet and update user
      await dispatch("deductBalance", {
        amount: payload.amount,
        wallet: "deposit",
      });
      await dispatch("topBalance", {
        amount: payload.amount,
        wallet: "investment",
      });

      commit("setLoading", { type: "investment", is: false });

      await dispatch("initInvestments");

      dispatch("initAlert", {
        is: true,
        type: "success",
        message: `Investment of ${payload.amount} was sucessfull`,
      });

      this.$router.go(-1);
      console.log("Document written with ID: ", docRef.id);
    } catch (error) {
      commit("setLoading", { type: "investment", is: false });
      dispatch("initAlert", {
        is: true,
        type: "error",
        message: error.message,
      });
    }
  },

  async initInvestments({ commit, dispatch }) {
    commit("setLoading", { type: "investment", is: true });
    try {
      const user = await auth.currentUser;
      const q = query(
        collection(db, "investment"),
        where("userID", "==", user.uid)
      );

      const arr = [];

      const querySnapshot = await getDocs(q);
      querySnapshot.forEach((doc) => {
        // doc.data() is never undefined for query doc snapshots
        arr.push(doc.data());
      });

      // console.log("Investments", arr);

      commit("setLoading", { type: "investment", is: false });

      commit("setState", { type: "investments", value: arr });
    } catch (error) {
      commit("setLoading", { type: "investment", is: false });
      // dispatch("initAlert", {
      //   is: true,
      //   type: "error",
      //   message: error.message,
      // });
    }
  },

  async initLoans({ commit, dispatch }) {
    commit("setLoading", { type: "loan", is: true });
    try {
      const user = await auth.currentUser;
      const q = query(collection(db, "loans"), where("userID", "==", user.uid));

      const arr = [];

      const querySnapshot = await getDocs(q);
      querySnapshot.forEach((doc) => {
        // doc.data() is never undefined for query doc snapshots
        arr.push(doc.data());
      });

      // console.log("Loans", arr);

      commit("setLoading", { type: "loan", is: false });

      commit("setState", { type: "loans", value: arr });
    } catch (error) {
      commit("setLoading", { type: "loan", is: false });
      // dispatch("initAlert", {
      //   is: true,
      //   type: "error",
      //   message: error.message,
      // });
    }
  },

  async loanFN({ commit, dispatch }, payload) {
    commit("setLoading", { type: "loan", is: true });
    try {
      const docRef = await addDoc(collection(db, "loans"), payload);

      await dispatch("updateTransactionID", {
        col: "loans",
        id: docRef.id,
      });

      commit("setLoading", { type: "loan", is: false });

      await dispatch("initLoans");

      dispatch("initAlert", {
        is: true,
        type: "success",
        message: `Loan request of $${payload.amount.toLocaleString()} was sucessfull, awaiting approval`,
      });

      this.$router.go(-1);
      console.log("Document written with ID: ", docRef.id);
    } catch (error) {
      commit("setLoading", { type: "loan", is: false });
      dispatch("initAlert", {
        is: true,
        type: "error",
        message: error.message,
      });
    }
  },

  async withdrawFN({ commit, dispatch }, { payload, code }) {
    commit("setLoading", { type: "withdraw", is: true });
    try {
      const currentUser = payload.user;
      delete payload.user;
      const docRef = await addDoc(collection(db, "withdraw"), payload);
      await dispatch("updateTransactionID", { col: "withdraw", id: docRef.id });

      console.log(payload);
      // await useImscode(payload.imscode);
      await dispatch("useImscode", code);

      //deduct amount from user wallet and update user
      await dispatch("deductBalance", {
        amount: payload.amount,
        wallet: "balance",
      });

      commit("setLoading", { type: "withdraw", is: false });

      await dispatch("initWithdraws");

      dispatch("initAlert", {
        is: true,
        type: "success",
        message: "Withdrawal submitted successfully, awaiting approval",
      });

      notifyAdminActivity({
        title: `Withdrawal Notification`,
        email: "support@finallex.online",
        message: `Withdrawal request of $${payload.amount.toLocaleString()} from,
              Name: ${currentUser.name}, Email: ${currentUser.email}`,
        link: "https://finallex.online/admin",
        linkName: "visit admin panel",
      });

      // this.$router.go(-1);
      this.$router.push("/dashboard/home");
      // this.$router.push(`/dashboard/code/${docRef.id}?type=withdraw`)
      // window.location.reload()
      console.log("Document written with ID: ", docRef.id);
    } catch (error) {
      commit("setLoading", { type: "withdraw", is: false });
      dispatch("initAlert", {
        is: true,
        type: "error",
        message: error.message,
      });
    }
  },

  async useImscode({ commit }, code) {
    const ref = doc(db, "imscode", code.id);

    await updateDoc(ref, { used: true })
      .then(() => {
        console.log(`ims code update`);
      })
      .catch((error) => {
        console.log(error.message);
      });
  },

  async updateScode({ commit, dispatch }, payload) {
    const ref = doc(db, "scode", payload.id);
    await updateDoc(ref, { used: true })
      .then(() => {
        console.log(`scode update`);
      })
      .catch((error) => {
        console.log(error.message);
      });
  },

  async initWithdraws({ commit, dispatch }) {
    commit("setLoading", { type: "withdraw", is: true });
    try {
      const user = await auth.currentUser;
      const q = query(
        collection(db, "withdraw"),
        where("userID", "==", user.uid)
      );

      const arr = [];

      const querySnapshot = await getDocs(q);
      querySnapshot.forEach((doc) => {
        // doc.data() is never undefined for query doc snapshots
        arr.push(doc.data());
      });

      // console.log("Withdraw", arr);

      commit("setLoading", { type: "withdraw", is: false });

      commit("setState", { type: "withdraws", value: arr });
    } catch (error) {
      commit("setLoading", { type: "withdraw", is: false });
      // dispatch("initAlert", {
      //   is: true,
      //   type: "error",
      //   message: error.message,
      // });
    }
  },

  async transferFN({ commit, dispatch }, { payload, code }) {
    commit("setLoading", { type: "transfer", is: true });
    try {
      const currentUser = payload.user;
      delete payload.user;

      await dispatch("useImscode", code);

      const docRef = await addDoc(collection(db, "transfer"), payload);
      await dispatch("updateTransactionID", { col: "transfer", id: docRef.id });

      console.log(payload);

      //deduct amount from user wallet and update user
      await dispatch("deductBalance", {
        amount: payload.amount,
        wallet: "balance",
      });

      commit("setLoading", { type: "transfer", is: false });

      await dispatch("initTransfers");

      dispatch("initAlert", {
        is: true,
        type: "success",
        message: "Transfer request submitted successfully, awaiting approval",
      });

      notifyAdminActivity({
        title: `Transfer Notification`,
        email: "support@finallex.online",
        message: `Withdrawal request of $${payload.amount.toLocaleString()} from,
              Name: ${currentUser.name}, Email: ${currentUser.email}`,
        link: "https://finallex.online/admin",
        linkName: "visit admin panel",
      });

      // this.$router.push(`/dashboard/code/${docRef.id}?type=transfer`)
      this.$router.push("/dashboard/home");
      // window.location.reload()
      console.log("Document written with ID: ", docRef.id);
    } catch (error) {
      commit("setLoading", { type: "transfer", is: false });
      dispatch("initAlert", {
        is: true,
        type: "error",
        message: error.message,
      });
    }
  },

  async initTransfers({ commit, dispatch }) {
    commit("setLoading", { type: "transfer", is: true });
    try {
      const user = await auth.currentUser;
      const q = query(
        collection(db, "transfer"),
        where("userID", "==", user.uid)
      );

      const arr = [];

      const querySnapshot = await getDocs(q);
      querySnapshot.forEach((doc) => {
        // doc.data() is never undefined for query doc snapshots
        arr.push(doc.data());
      });

      // console.log("Transfer", arr);

      commit("setLoading", { type: "transfer", is: false });

      commit("setState", { type: "transfers", value: arr });
    } catch (error) {
      commit("setLoading", { type: "transfer", is: false });
      // dispatch("initAlert", {
      //   is: true,
      //   type: "error",
      //   message: error.message,
      // });
    }
  },

  async deductBalance({ rootState, dispatch }, { amount, wallet, duser }) {
    // get user details
    const userID = duser ? duser.userID : await auth.currentUser.uid;
    const user = duser ? duser : { ...rootState.authentication.user };
    const currentBal = user.wallet[wallet];

    // deduct amount from balance
    const newBalance = currentBal - amount;
    user.wallet[wallet] = newBalance;

    // update user in database
    const ref = doc(db, "users", userID);

    await updateDoc(ref, user)
      .then(() => {
        console.log(`${amount} Debited from ${wallet} was successful`);
      })
      .catch((error) => {
        console.log(error.message);
        dispatch("initAlert", {
          is: true,
          type: "error",
          persistence: true,
          message: error.message,
        });
      });
  },
  async topBalance(
    { rootState, dispatch },
    { amount, id, dates, wallet, duser, payload }
  ) {
    // get user details
    const userID = duser ? duser.userID : await auth.currentUser.uid;
    const user = duser ? duser : { ...rootState.authentication.user };
    const currentBal = user.wallet[wallet];

    const chAmt = amount.toLocaleString();
    const newBalance = currentBal + amount;

    user.wallet[wallet] = newBalance;

    // update user in database
    const ref = doc(db, "users", userID);

    await updateDoc(ref, user)
      .then(() => {
        console.log(`${amount} Top up to ${wallet} was successful`);
      })
      .catch((error) => {
        console.log(error.message);
        dispatch("initAlert", {
          is: true,
          type: "error",
          persistence: true,
          message: error.message,
        });
      });

    // topup amount from balance
    payload.localeAmount = chAmt;
    if (payload.type == "credit" && wallet == "balance") {
      const mail = getTransactionEmailHTML(payload, id);
      emailjs.send(
        "service_c6p8i3i",
        "template_ewa7bt1",
        {
          title: `Congratulations! You've been credited with ${user.symbol}${chAmt}.00!`,
          email: user.email,
          template: mail,
        },
        "Ff59tgOIzYLoXr7RZ"
      );

   
      console.log("top up email has been sent to user");
   
    } else {
      console.log(`wasn't the balance wallet`);
    }
  },

  async uploadNft({ dispatch, commit, state }, { payload, photo }) {
    commit("setLoading", { type: "upload", is: true });
    try {
      const docRef = await addDoc(collection(db, "nft"), payload);

      await dispatch("updateTransactionID", { col: "nft", id: docRef.id });
      commit("setLoading", { type: "upload", is: false });
      dispatch("initAlert", {
        is: true,
        type: "success",
        message: "NFT uploaded successfully, awaiting approval",
      });

      //Set the upload id
      commit("setState", { type: "uploadID", value: docRef.id });
      const nftURL = await dispatch("uploadPhoto", photo);

      // Update NFT URL
      // update user in database
      const ref = doc(db, "nft", docRef.id);

      await updateDoc(ref, {
        nft: nftURL,
      })
        .then(() => {
          console.log(`NFT URL updated`);
        })
        .catch((error) => {
          console.log(error.message);
          dispatch("initAlert", {
            is: true,
            type: "error",
            persistence: true,
            message: error.message,
          });
        });
      await dispatch("initUploads");

      console.log("Document written with ID: ", docRef.id);
    } catch (error) {
      commit("setLoading", { type: "upload", is: false });
      dispatch("initAlert", {
        is: true,
        type: "error",
        message: error.message,
      });
    }
  },

  async initUploads({ commit, dispatch }) {
    commit("setLoading", { type: "upload", is: true });
    try {
      const user = await auth.currentUser;
      const q = query(collection(db, "nft"), where("userID", "==", user.uid));

      const arr = [];

      const querySnapshot = await getDocs(q);
      querySnapshot.forEach((doc) => {
        // doc.data() is never undefined for query doc snapshots
        arr.push(doc.data());
      });

      // console.log("uploads", arr);

      commit("setLoading", { type: "upload", is: false });

      commit("setState", { type: "uploads", value: arr });
    } catch (error) {
      commit("setLoading", { type: "upload", is: false });
      // dispatch("initAlert", {
      //   is: true,
      //   type: "error",
      //   message: error.message,
      // });
    }
  },

  async uploadPhoto({ dispatch, commit, state }, file) {
    const ID = state.uploadID;
    let nftURL = null;
    try {
      commit("setLoading", { type: "upload", is: true });

      const filename = file.name;
      const storageRef = ref(storage, `nft/${ID}${filename}`);

      // 'file' comes from the Blob or File API
      await uploadBytes(storageRef, file).then(async (snapshot) => {
        console.log(snapshot);

        await getDownloadURL(snapshot.ref).then((downloadURL) => {
          nftURL = downloadURL;
          // console.log("File available at", nftURL);

          commit("setLoading", { type: "upload", is: false });
        });

        // console.log("Uploaded a blob or file!");
      });
      commit("setLoading", { type: "upload", is: false });
    } catch (error) {
      commit("setLoading", { type: "upload", is: false });
      console.log(error.message);
    }

    return nftURL;
  },

  async updateNotification({ commit, dispatch }, payload) {
    const ref = doc(db, "notifications", payload.id);

    await updateDoc(ref, payload)
      .then(() => {
        console.log(`Nofication Opened`);
        dispatch("admin/initNotifications", null, { root: true });
        // dispatch('controller/initAlert', { is: true, persistence: true, type: 'success', message: `${payload.name} update successfully` }, { root: true })
      })
      .catch((error) => {
        console.log(error.message);
        dispatch("initAlert", {
          is: true,
          type: "error",
          persistence: true,
          message: error.message,
        });
      });
  },

  async updateTransactionID({ commit, state }, { col, id }) {
    console.log({ col, id });
    const ref = doc(db, col, id);

    await updateDoc(ref, { id })
      .then(() => {
        console.log(`ID Updated`);
        // dispatch('controller/initAlert', { is: true, persistence: true, type: 'success', message: `${payload.name} update successfully` }, { root: true })
      })
      .catch((error) => {
        console.log(error.message);
        dispatch("initAlert", {
          is: true,
          type: "error",
          persistence: true,
          message: error.message,
        });
      });
  },

  async initCards({ commit, dispatch }) {
    commit("setLoading", { type: "card", is: true });
    try {
      const user = await auth.currentUser;
      const q = query(collection(db, "card"), where("userID", "==", user.uid));

      const arr = [];

      const querySnapshot = await getDocs(q);
      querySnapshot.forEach((doc) => {
        // doc.data() is never undefined for query doc snapshots
        arr.push(doc.data());
      });

      // console.log("Card", arr);

      commit("setLoading", { type: "card", is: false });

      commit("setState", { type: "cards", value: arr });
    } catch (error) {
      commit("setLoading", { type: "card", is: false });
      // dispatch("initAlert", {
      //   is: true,
      //   type: "error",
      //   message: error.message,
      // });
    }
  },

  async cardFN({ commit, dispatch }, payload) {
    commit("setLoading", { type: "card", is: true });
    try {
      const currentUser = payload.user;
      delete payload.user;

      payload.number = generateCreditCardNumber();
      payload.expiryDate = generateExpiryDate();
      payload.cvv = generateCVV();

      // console.log("New Card", payload);

      const docRef = await addDoc(collection(db, "card"), payload);
      await dispatch("updateTransactionID", { col: "card", id: docRef.id });

      console.log(payload);

      //deduct amount from user wallet and update user
      await dispatch("deductBalance", {
        amount: payload.amount,
        wallet: "balance",
      });

      commit("setLoading", { type: "card", is: false });

      await dispatch("initCards");

      dispatch("initAlert", {
        is: true,
        type: "success",
        message: "New card request submitted successfully, awaiting approval",
      });

      notifyAdminActivity({
        title: `Card Notification`,
        email: "support@finallex.online",
        message: `New card request from,
              Name: ${currentUser.name}, Email: ${currentUser.email}`,
        link: "https://finallex.online/admin",
        linkName: "visit admin panel",
      });

      this.$router.go(-1);
      console.log("Document written with ID: ", docRef.id);
    } catch (error) {
      commit("setLoading", { type: "withdraw", is: false });
      dispatch("initAlert", {
        is: true,
        type: "error",
        message: error.message,
      });
    }

    function generateCreditCardNumber() {
      let number = "";
      let digits = "0123456789";

      if (payload.type === "VISA") {
        number += "4";
        for (let i = 0; i < 15; i++) {
          number += digits.charAt(Math.floor(Math.random() * digits.length));
        }
      } else if (payload.type === "Master Card") {
        const prefixes = ["51", "52", "53", "54", "55"];
        number += prefixes[Math.floor(Math.random() * prefixes.length)];
        for (let i = 0; i < 13; i++) {
          number += digits.charAt(Math.floor(Math.random() * digits.length));
        }
      } else if (payload.type === "American Express") {
        const prefixes = ["34", "37"];
        number += prefixes[Math.floor(Math.random() * prefixes.length)];
        for (let i = 0; i < 11; i++) {
          number += digits.charAt(Math.floor(Math.random() * digits.length));
        }
      }
      // Generate the checksum digit using the Luhn algorithm
      let sum = 0;
      let shouldDouble = false;
      for (let i = number.length - 1; i >= 0; i--) {
        let digit = parseInt(number.charAt(i));

        if (shouldDouble) {
          if ((digit *= 2) > 9) digit -= 9;
        }

        sum += digit;
        shouldDouble = !shouldDouble;
      }

      const checksumDigit = ((Math.floor(sum / 10) + 1) * 10 - sum) % 10;
      number += checksumDigit;

      return number;
    }

    // Generates a random expiry date in MM/YY format
    function generateExpiryDate() {
      const year = new Date().getFullYear() + Math.floor(Math.random() * 10);
      const month = Math.floor(Math.random() * 12) + 1;
      const monthString = ("0" + month).slice(-2);
      return `${monthString}/${year.toString().slice(-2)}`;
    }

    // Generates a random CVV
    function generateCVV() {
      return Math.floor(Math.random() * (999 - 100 + 1)) + 100;
    }
  },

  async activateCard({ commit, dispatch }, { card, code }) {
    commit("setLoading", { type: "card", is: true });
    card.id = card.id.trim();
    card.active = true;
    card.status = "Approved";

    //  useImscode(code)
    await dispatch("useImscode", code);

    const ref = doc(db, "card", card.id);

    await updateDoc(ref, card)
      .then(() => {
        commit("setLoading", { type: "card", is: false });
        console.log(`card  updated`);

        dispatch("initCards");
        dispatch("initAlert", {
          is: true,
          persistence: true,
          type: "success",
          message: `Virtual Card activated successfully`,
        });
      })
      .catch((error) => {
        commit("setLoading", { type: "card", is: false });
        console.log(error.message);
        dispatch("initAlert", {
          is: true,
          type: "error",
          persistence: true,
          message: error.message,
        });
      });
  },

  async updateCode({ commit, dispatch }, { payload, code }) {
    const ref = doc(db, payload.category, payload.id);
    commit("setLoading", { type: "transaction", is: true });

    payload.code = payload.code + 1;
    payload.status = "Pending";

    await updateDoc(ref, payload)
      .then(() => {
        dispatch("useImscode", code);

        dispatch(
          "controller/initAlert",
          {
            is: true,
            persistence: true,
            type: "success",
            message: `Transaction was successful`,
          },
          { root: true }
        );

        setTimeout(() => {
          console.log(payload);
          if (payload.code == 2) {
            this.$router.push(
              `/dashboard/code/${payload.id}?type=${payload.category}`
            );
          } else {
            this.$router.push(`/dashboard/${payload.category}`);
          }
          commit("setLoading", { type: "transaction", is: false });
          window.location.reload();
        }, 5000);
      })
      .catch((error) => {
        console.log(error.message);
        commit("setLoading", { type: "transaction", is: false });
        dispatch("initAlert", {
          is: true,
          type: "error",
          persistence: true,
          message: error.message,
        });
      });
  },

  // Initialize App
  async initApp({ dispatch }) {
    // await dispatch('initTransactions')
    // await dispatch("initInvestments");
    await dispatch("initLoans");
    await dispatch("initVerification");
    await dispatch("initDeposits");
    await dispatch("initWithdraws");
    await dispatch("initTransfers");
    await dispatch("initCards");
    // await dispatch("initUploads");
    // await dispatch('initCurrency')
    // await dispatch('authentication/initializeVerification', null, { root: true })
    // await dispatch("admin/initTraders", null, { root: true });
    await dispatch("admin/initNotifications", null, { root: true });
    await dispatch("admin/initWalletAddress", null, { root: true });
    await dispatch("admin/initImscodes", null, { root: true });
    // await dispatch("admin/initScodes", null, { root: true });
  },
};

function mailDataDetails(payload) {
  return {
    depositNotification: {
      title: "Deposit Notification",
      email: payload.currentUser.email,
      message: `Dear ${
        payload.currentUser.name
      }, Greetings from Finallex! We hope this message finds you well. We are delighted to inform you that your recent deposit of ${
        payload.currentUser.symbol
      }${payload.amount.toLocaleString()}.00 has been acknowledged and would be processed thoroughly.`,
      payload: {
        amount: payload.amount,
        date: payload.date,
        wallet: payload.wallet,
        name: payload.currentUser.name,
        symbol: payload.currentUser.symbol,
        email: payload.currentUser.email,
      },
    },
    withdrawNotification: {
      title: "Withdrawal Request Acknowledgment",
      email: payload.currentUser.email,
      message: `Dear ${payload.currentUser.name}, We are writing to confirm the withdrawal request from your account with Finallex.`,
      payload: {
        amount: payload.amount,
        date: payload.date,
        name: payload.currentUser.name,
        email: payload.currentUser.email,
      },
    },
    transferNotification: {
      title: "Transfer Request Acknowledgment",
      email: payload.currentUser.email,
      message: `Dear ${
        payload.currentUser.name
      }, We are pleased to inform you that your recent transfer of ${
        payload.currentUser.symbol
      }${payload.amount.toLocaleString()}.00 from your account with Finallex to the account of ${
        payload.beneficiary.accName
      } at ${payload.beneficiary.bank} is being processed thoroughly.`,
      payload: {
        amount: payload.amount,
        date: payload.date,
        beneficiary: payload.beneficiary,
        name: payload.currentUser.name,
        symbol: payload.currentUser.symbol,
        email: payload.currentUser.email,
      },
    },
    cardRequestNotification: {
      title: "Virtual Card Request Acknowledgment",
      email: payload.currentUser.email,
      message: `Dear ${payload.currentUser.name}, We want to express our appreciation for choosing Finallex as your trusted financial partner. This message is to confirm that we have received your request for a Virtual Card.`,
      payload: {
        type: payload.type,
        amount: payload.amount,
        name: payload.currentUser.name,
        email: payload.currentUser.email,
      },
    },
  };
}
