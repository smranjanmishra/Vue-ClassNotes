<template>
  <div>
    <h1>MyBank App</h1>
    <button @click="toggleDashboard">
      {{ showDashboard ? "Logout" : "Login" }}
    </button>

    <BankDashboard
      v-if="showDashboard"
      :user="user"
      @update-balance="user.balance = $event"
    />
  </div>
</template>

<script>
import BankDashboard from "./components/BankDashboard.vue";
export default {
  name: "App",
  components: { BankDashboard },
  data() {
    return {
      showDashboard: true,
      user: { name: "Sagar B V", balance: 5000 },
    };
  },
  methods: {
    toggleDashboard() {
      this.showDashboard = !this.showDashboard;
    },
  },
};
</script>
