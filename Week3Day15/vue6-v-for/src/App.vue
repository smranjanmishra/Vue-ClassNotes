<template>
  <div class="transactions">
    <h3>Recent Transactions</h3>
    <ul>
      <li v-for="(txn, index) in transactions" :key="index">
        {{ txn.date }}--{{ txn.description }}: ${{ txn.amount }}
      </li>
    </ul>
  </div>
</template>

<script>
export default {
  data() {
    return {
      transactions: [
        { date: "2025-08-15", description: "Salary", amount: 3000 },
        { date: "2025-08-16", description: "Grocery Store", amount: -120 },
        { date: "2025-08-17", description: "Electric Bill", amount: -80 },
      ],
    };
  },
};
</script>