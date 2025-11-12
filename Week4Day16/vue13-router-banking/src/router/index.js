import { createRouter, createWebHistory } from "vue-router";
import Home from "../views/HomePage.vue";
import Accounts from "../views/AccountsDetails.vue";
import Transactions from "../views/TransactionsDetails.vue";

const routes = [
  { path: "/", name: "Home", component: Home },
  { path: "/accountsDetails", name: "Accounts", component: Accounts },
  {
    path: "/transactionsDetails",
    name: "Transactions",
    component: Transactions,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
