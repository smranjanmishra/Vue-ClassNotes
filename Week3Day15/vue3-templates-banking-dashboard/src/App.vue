<template>
<HelloWorld></HelloWorld>
  <div class="bank-dashboard">
    <h1>Welcome, {{ customerName }}</h1>

    <section>
      <h2>Account Information</h2>
      <p>Account Number: {{ accountNumber }}</p>
      <p>Account Balance: ${{ balance }}</p>
    </section>

    <section>
      <h2>Recent Transaction</h2>
      <p>Date: {{ lastTransaction.date }}</p>
      <p>Description: {{ lastTransaction.description }}</p>
      <p>Amount: ${{ lastTransaction.amount }}</p>
    </section>

    <section>
      <h2>Transaction Summary</h2>
      <p>Recipient: {{ transfer.recipient }}</p>
      <p>Amount: ${{ transfer.amount }}</p>
      <p>Status: {{ transfer.status }}</p>
    </section>
  </div>
</template>

<script>
import HelloWorld from './components/HelloWorld.vue';

export default {
  name: "BankDashboard",
  components: {
    HelloWorld,
  },
  data() {
    return {
      customerName: "Alice Johnson",
      accountNumber: "1234-5678-9012",
      balance: 2500.75,
      lastTransaction: {
        date: "2025-08-15",
        description: "ATM Withdrawal",
        amount: -200,
      },
      transfer: {
        recipient: "Bob Smith",
        amount: 150,
        status: "Completed",
      },
    };
  },
};
</script>

<style scoped>
.bank-dashboard {
  padding: 20px;
  background: #f5f8fa;
  border-radius: 8px;
}
section {
  margin-top: 16px;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 6px;
  background: #fff;
}
</style>