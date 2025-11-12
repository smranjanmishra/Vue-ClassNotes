<template>
  <div>
    <h2>Login</h2>
    <button @click="login">Login as User</button>
    <button @click="logout">Logout</button>
  </div>
</template>

<script>
export default {
  name: "LoginDetails",
  methods: {
    login() {
      // Fake authentication token
      localStorage.setItem("authToken", "123456789");
      this.$router.push("/accountsDetails");
    },
    logout() {
      localStorage.removeItem("authToken");
      this.$router.push("/");
    },
  },
};
</script>
