<template>
  <div>
    <h1>My Banking Portal</h1>
    <nav>
      <router-link to="/dashboard">Dashboard</router-link>
    </nav>
    <hr />
    <router-view></router-view>
  </div>
</template>

<style>
nav a {
  margin: 0 10px;
  text-decoration: none;
  color: #007bff;
}
nav a.router-link-exact-active {
  font-weight: bold;
  color: #0056b3;
}
</style>

