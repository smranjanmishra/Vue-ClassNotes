<template>
  <div class="banking-app">
    <h1>Banking Dashboard</h1>
    <p><strong>Customer:</strong> {{ customerName }}</p>
    <p><strong>Balance:</strong> ₹{{ balance }}</p>

    <!-- Button to simulate withdrawals -->
    <button @click="withdraw(2000)">Withdraw ₹2000</button>

    <!-- Alert message -->
    <p v-if="alertMessage" class="alert">{{ alertMessage }}</p>
  </div>
</template>

<script>
export default {
  name: "BankingDashboard",

  data() {
    return {
      customerName: "Anoohya",
      balance: 10000,
      alertMessage: "",
    };
  },

  methods: {
    withdraw(amount) {
      if (this.balance >= amount) {
        this.balance -= amount;
      }
    },
  },

  watch: {
    // Watcher on balance
    balance(newVal, oldVal) {
      if (newVal < 5000) {
        this.alertMessage = `Balance dropped from ₹${oldVal} to ₹${newVal}. Low Balance! Please deposit funds.`;
      } else {
        this.alertMessage = `Balance updated: ₹${oldVal} → ₹${newVal}`;
      }
    },
  },
};
</script>

<style>
.banking-app {
  max-width: 400px;
  padding: 16px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-family: Arial, sans-serif;
}

button {
  padding: 8px 12px;
  margin-top: 10px;
  border: none;
  border-radius: 4px;
  background: #1976d2;
  color: white;
  cursor: pointer;
}

.alert {
  margin-top: 12px;
  color: red;
  font-weight: bold;
}
</style>
