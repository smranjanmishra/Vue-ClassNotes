import { createRouter, createWebHistory } from "vue-router"
import AccountList from "../components/AccountList.vue";
import AddAccount from "../components/AddAccount.vue";
import EditAccount from "../components/EditAccount.vue";
import DeleteAccount from "../components/DeleteAccount.vue";

const routes = [
    { path: "/accounts", component: AccountList },
    { path: "/add-account", component: AddAccount },
    { path: "/edit-account/:id", component: EditAccount, props: true},
    { path: "/delete-account/:id", component: DeleteAccount, props: true},
];

const router = createRouter({
    history: createWebHistory(),
    routes,
});
export default router;