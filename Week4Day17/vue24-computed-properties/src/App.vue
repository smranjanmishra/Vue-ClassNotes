<template>
  <div>
    <h1>MyBank Dashboard</h1>

    <!-- Toggle child component to simulate login/logout -->
    <button @click="toggleDashboard">
      {{ showDashboard ? "Logout" : "Login" }}
    </button>

    <!-- BankDashboard child component -->
    <BankDashboard
      v-if="showDashboard"
      :account-holder="user.accountHolder"
      :balance="user.balance"
      @update-balance="updateBalance"
    />
  </div>
</template>

<script>
import BankDashboard from "./components/BankDashboard.vue";

export default {
  name: "App",
  components: { BankDashboard },
  data() {
    return {
      showDashboard: true,
      user: {
        accountHolder: "Sagar B V",
        balance: 5000,
      },
    };
  },
  methods: {
    toggleDashboard() {
      this.showDashboard = !this.showDashboard;
    },
    updateBalance(newBalance) {
      this.user.balance = newBalance;
    },
  },
};
</script>

<style>
button {
  margin: 10px 0;
  padding: 5px 10px;
  border-radius: 5px;
  cursor: pointer;
}
</style>