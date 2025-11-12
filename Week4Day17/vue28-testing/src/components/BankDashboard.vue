<template>
  <div>
    <h2>{{ accountHolder }}</h2>
    <p>Balance: {{ formattedBalance }}</p>

    <button @click="deposit(1000)">Deposit ₹1000</button>
    <button @click="withdraw(500)">Withdraw ₹500</button>
  </div>
</template>

<script>
export default {
  name: 'BankDashboard',
  props: {
    accountHolder: {
      type: String,
      required: true
    },
    balance: {
      type: Number,
      required: true
    }
  },
  computed: {
    formattedBalance() {
      return `₹${this.balance}`;
    }
  },
  methods: {
    deposit(amount) {
      this.$emit('update-balance', this.balance + amount);
    },
    withdraw(amount) {
      if (this.balance >= amount) {
        this.$emit('update-balance', this.balance - amount);
      } else {
        this.$emit('error', 'Insufficient balance!');
      }
    }
  }
};
</script>
