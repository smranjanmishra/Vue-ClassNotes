<template>
  <div class="banking-dashboard">
    <AccountBalance :customerName="customerName" :balance="balance" />

    <TransactionsList :transactions="transactions" />

    <MoneyTransfer @transfer="handleTransfer" />
  </div>
</template>

<script>
import AccountBalance from './components/AccountBalance.vue';
import MoneyTransfer from './components/MoneyTransfer.vue'
import TransactionsList from './components/TransactionsList.vue'

export default {
  name: "App",
  components: { AccountBalance, TransactionsList, MoneyTransfer },
  data() {
    return {
      customerName: "Prerana Malhotra",
      balance: 2500,
      transactions: [
        { date: "2025-08-15", description: "Salary", amount: 3000 },
        { date: "2025-08-16", description: "Grocery Store", amount: -120 },
        { date: "2025-08-17", description: "Electricity Bill", amount: 80 },
      ],
    };
  },
  methods:  {
    handleTransfer({recipient, amount}) {
      this.transactions.unshift({
        date: new Date().toISOString().split("T")[0],
        description: `Transfer to ${recipient}`,
        amount: -amount,
      });
      this.balance -= amount;
    },
  },
};
</script>

<style>
.banking-dashboard {
  padding: 20px;
  font-family: Arial, sans-serif;
}
</style>
