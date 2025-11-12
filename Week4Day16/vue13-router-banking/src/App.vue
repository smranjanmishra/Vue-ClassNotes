<template>
  <div>
    <h1>My Bank Routes</h1>
    <nav>
      <router-link to="/">Home</router-link> |
      <router-link to="/accountsDetails">Accounts</router-link> |
      <router-link to="/transactionsDetails">Transactions</router-link>
    </nav>
    <hr />
    <router-view></router-view>
  </div>
</template>

<script>
export default {
  name: "App",
};
</script>
