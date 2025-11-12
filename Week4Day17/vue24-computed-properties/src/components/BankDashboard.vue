<template>
  <div class="dashboard">
    <h2>Welcome, {{ accountHolder }}</h2>
    <p>Balance: ₹{{ balance }}</p>
    <p>Status: {{ accountStatus }}</p>
    <p>Balance (formatted): {{ formattedBalance }}</p>

    <button @click="deposit(1000)">Deposit ₹1000</button>
    <button @click="withdraw(500)">Withdraw ₹500</button>
  </div>
</template>

<script>
export default {
  data() {
    return {
      accountHolder: "Sagar B V",
      balance: 5000,
    };
  },
  computed: {
    // Computed property to format balance
    formattedBalance() {
      return this.balance.toLocaleString("en-IN", {
        style: "currency",
        currency: "INR",
      });
    },
    // Computed property to check account status
    accountStatus() {
      return this.balance >= 0 ? "Active" : "Overdrawn";
    },
  },
  methods: {
    deposit(amount) {
      this.balance += amount;
    },
    withdraw(amount) {
      if (this.balance >= amount) this.balance -= amount;
      else alert("Insufficient balance!");
    },
  },
};
</script>

<style scoped>
.dashboard {
  border: 1px solid #ccc;
  padding: 20px;
  width: 300px;
  border-radius: 10px;
  background-color: #f0f8ff;
}
button {
  margin-right: 10px;
  margin-top: 10px;
  padding: 5px 10px;
  border-radius: 5px;
  cursor: pointer;
}
</style>