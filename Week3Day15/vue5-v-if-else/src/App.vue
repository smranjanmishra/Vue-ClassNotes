<template>
  <div class="account">
    <h2 v-if="loggedIn">Welcome back, {{ customerName }}</h2>
    <p v-if="loggedIn">Your balance is: ${{ balance }}</p>
    <p v-else>Please log in to view your account details.</p>
  </div>
</template>

<script>
export default {
  data() {
    return {
      loggedIn: true,
      customerName: "Sagar",
      balance: 2500,
    };
  },
};
</script>