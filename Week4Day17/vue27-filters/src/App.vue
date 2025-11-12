<template>
  <div>
    <h2>Balances:</h2>
    <p>USD: {{ formatCurrency(balance, "USD", "en-US") }}</p>
    <p>INR: {{ formatCurrency(balance, "INR", "en-IN") }}</p>
    <p>GBP: {{ formatCurrency(balance, "GBP", "en-GB") }}</p>
    <p>JPY: {{ formatCurrency(balance, "JPY", "ja-JP") }}</p>
    <p>EUR: {{ formatCurrency(balance, "EUR", "de-DE") }}</p>
  </div>
</template>

<script>
export default {
  data() {
    return {
      balance: 12345.67,
    };
  },
};
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  margin-top: 60px;
}
</style>
