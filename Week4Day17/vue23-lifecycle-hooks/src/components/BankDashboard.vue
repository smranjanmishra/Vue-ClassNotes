<template>
  <div class="dashboard">
    <h2>Welcome, {{ user.name }}</h2>
    <p>Balance: ₹{{ user.balance }}</p>
    <button @click="deposit(1000)">Deposit ₹1000</button>
    <button @click="withdraw(500)">Withdraw ₹500</button>
  </div>
</template>

<script>
export default {
  name: "BankDashboard",
  props: ["user"],
  mounted() {
    console.log("Child mounted");
  },
  beforeUpdate() {
    console.log("Child beforeUpdate");
  },
  updated() {
    console.log("Child updated");
  },
  beforeUnmount() {
    console.log("Child beforeUnmount");
  },
  unmounted() {
    console.log("Child unmounted");
  },
  methods: {
    deposit(amount) {
      this.$emit("update-balance", this.user.balance + amount);
    },
    withdraw(amount) {
      if (this.user.balance >= amount)
        this.$emit("update-balance", this.user.balance - amount);
      else alert("Insufficient balance!");
    },
  },
};
</script>
