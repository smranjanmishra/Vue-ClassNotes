<template>
  <div class="app">
    <h1>Banking Dashboard</h1>

    <!-- Deposit Form -->
    <div class="form-section">
      <h2>Deposit Money</h2>
      <input
        type="number"
        v-model="depositAmount"
        placeholder="Enter amount"
        @keyup.enter="depositMoney"
      />
      <button @click="depositMoney">Deposit</button>
    </div>

    <!-- Withdraw Form -->
    <div class="form-section">
      <h2>Withdraw Money</h2>
      <input
        type="number"
        v-model="withdrawAmount"
        placeholder="Enter amount"
        @keyup.enter="withdrawMoney"
      />
      <button @click="withdrawMoney">Withdraw</button>
    </div>

    <!-- Balance Display -->
    <div class="balance">
      <h2>Current Balance: ₹{{ balance }}</h2>
    </div>
  </div>
</template>

<script>
export default {
  name: "App",
  data() {
    return {
      balance: 5000,
      depositAmount: 0,
      withdrawAmount: 0,
    };
  },
  methods: {
    depositMoney() {
      if (this.depositAmount > 0) {
        this.balance += parseFloat(this.depositAmount);
        this.depositAmount = 0;
      } else {
        alert("Enter a valid deposit amount!");
      }
    },
    withdrawMoney() {
      if (this.withdrawAmount > 0 && this.withdrawAmount <= this.balance) {
        this.balance -= parseFloat(this.withdrawAmount);
        this.withdrawAmount = 0;
      } else {
        alert("Insufficient balance or invalid amount!");
      }
    },
  },
};
</script>

<style>
.app {
  font-family: Arial, sans-serif;
  text-align: center;
  padding: 2rem;
}
.form-section {
  margin: 1.5rem 0;
}
input {
  padding: 8px;
  margin-right: 10px;
}
button {
  padding: 8px 15px;
  cursor: pointer;
}
.balance {
  margin-top: 2rem;
  font-size: 1.2rem;
  font-weight: bold;
}
</style>