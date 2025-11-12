<template>
  <div>
    <h2>{{ profile.name }}’s Account</h2>
    <p>Account No: {{ profile.accountNumber }}</p>
    <p>Branch: {{ profile.branch }}</p>
    <h3>Current Balance: ₹{{ balance }}</h3>

    <h4>Recent Transactions:</h4>
    <ul>
      <li v-for="txn in transactions" :key="txn.id">
        {{ txn.date }} - {{ txn.type }} - ₹{{ txn.amount }}
      </li>
    </ul>

    <button @click="deposit(5000)">Deposit ₹5000</button>
    <button @click="withdraw(2000)">Withdraw ₹2000</button>
  </div>
</template>

<script>
import { mapState, mapActions } from "vuex";

export default {
  name: "BankDashboard",
  computed: {
    ...mapState(["profile", "balance", "transactions"]),
  },
  methods: {
    ...mapActions(["deposit", "withdraw"]),
  },
};
</script>
