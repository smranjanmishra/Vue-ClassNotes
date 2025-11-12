<template>
  <div id="app">
    <h2>Users List (Fetched via Axios)</h2>
    <ul>
      <li v-for="user in users" :key="user.id">
        {{ user.name }} -- {{ user.email }}
      </li>
    </ul>
  </div>
</template>

<script>
import axios from "axios";

export default {
  name: 'App',
  data() {
    return {
      user: []
    };
  },
  async created() {
    try {
      // REST API end point
      const response = await axios.get(
        "https://jsonplaceholder.typicode.com/users"
      );
      this.users = response.data;
    } catch (error) {
      console.error("Error fetching users:", error);
    }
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
