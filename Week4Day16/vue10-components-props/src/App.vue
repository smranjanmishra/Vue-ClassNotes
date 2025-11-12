<template>
  <div id="app">
    <h1>Welcome to My Bank</h1>
    <!-- The AccountDashboard component will be rendered here-->
     <AccountDashboard/>
  </div>
</template>

<script>
// Import the AccountDashboard component.
// The path is relative to the current file.
import AccountDashboard from './components/AccountDashboard.vue';

export default {
  // Register the imported components so they can be used in the template.
  components: {
    AccountDashboard,
  },
};
</script>

<style>
/* Basic styles for the root component */
#app {
  font-family: Arial, sans-serif;
  text-align: center;
  margin-top: 60px;
}
</style>
