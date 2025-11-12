import { createStore } from "vuex";

export default createStore({
  state: {
    profile: {
      name: "Prerana Baru",
      accountNumber: "SB-1002456789",
      branch: "Hyderabad Main Branch",
    },
    balance: 150000,
    transactions: [
      { id: 1, date: "2025-10-10", type: "Credit", amount: 20000 },
      { id: 2, date: "2025-10-12", type: "Debit", amount: 5000 },
      { id: 3, date: "2025-10-13", type: "Debit", amount: 2000 },
    ],
  },

  getters: {
    getProfile: (state) => state.profile,
    getBalance: (state) => state.balance,
    getTransactions: (state) => state.transactions,
    getTotalCredits: (state) =>
      state.transactions
        .filter((txn) => txn.type === "Credit")
        .reduce((sum, txn) => sum + txn.amount, 0),
    getTotalDebits: (state) =>
      state.transactions
        .filter((txn) => txn.type === "Debit")
        .reduce((sum, txn) => sum + txn.amount, 0),
  },

  mutations: {
    updateBalance(state, newBalance) {
      state.balance = newBalance;
    },
    addTransaction(state, transaction) {
      state.transactions.push(transaction);
    },
    updateProfile(state, newProfile) {
      state.profile = { ...state.profile, ...newProfile };
    },
  },

  actions: {
    deposit({ commit, state }, amount) {
      const newBalance = state.balance + amount;
      commit("updateBalance", newBalance);
      commit("addTransaction", {
        id: Date.now(),
        date: new Date().toISOString().split("T")[0],
        type: "Credit",
        amount,
      });
    },
    withdraw({ commit, state }, amount) {
      if (state.balance >= amount) {
        const newBalance = state.balance - amount;
        commit("updateBalance", newBalance);
        commit("addTransaction", {
          id: Date.now(),
          date: new Date().toISOString().split("T")[0],
          type: "Debit",
          amount,
        });
      } else {
        alert("Insufficient Balance");
      }
    },
  },
});
