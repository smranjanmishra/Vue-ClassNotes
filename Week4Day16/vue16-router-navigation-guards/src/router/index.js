import { createRouter, createWebHistory } from "vue-router";
import HomePage from "../views/HomePage.vue";
import LoginDetails from "../views/LoginDetails.vue";
import AccountsDetails from "../views/AccountsDetails.vue";
import TransactionsDetails from "../views/TransactionsDetails.vue";

const routes = [
  { path: "/", name: "Home", component: HomePage },
  { path: "/loginDetails", name: "Login", component: LoginDetails },
  {
    path: "/accountsDetails",
    name: "Accounts",
    component: AccountsDetails,
    meta: { requiresAuth: true },
  },
  {
    path: "/transactionsDetails",
    name: "Transactions",
    component: TransactionsDetails,
    meta: { requiresAuth: true },
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

// Global Navigation Guard
router.beforeEach((to, from, next) => {
  const isAuthenticated = localStorage.getItem("authToken") !== null;

  if (to.meta.requiresAuth && !isAuthenticated) {
    next({ name: "LoginDetails" });
  } else {
    next();
  }
});

export default router;
