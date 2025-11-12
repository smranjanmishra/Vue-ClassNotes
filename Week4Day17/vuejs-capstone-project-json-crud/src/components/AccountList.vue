<template>
    <div>
        <h2>Accounts</h2>
        <ul>
            <li v-for="account in accounts" :key="account.id">
                {{ account.name }} - Balance: ${{ account.balance }}
                <button @click="$router.push(`/edit/${account.id}`)">Edit</button>
                <button @click="deleteAccount(account.id)">Delete</button>
            </li>
        </ul>
    </div>
</template>
 

<script>
import axios from "axios";
export default {
    name: "AccountList",
    data() {
        return {
            accounts: [],
        };
    },
    created() {
        this.fetchAccounts();
    },
    methods: {
        fetchAccounts() {
            axios
            .get("http://localhost:5000/accounts")
            .then((res) => {
                this.accounts = res.data;
            })
            .catch((err) => console.error("Error fetching accounts:", err));
        },
        deleteAccount(id) {
            axios
            .delete(`http://localhost:5000/accounts/${id}`)
            .then(() => this.fetchAccounts())
            .catch((err) => console.error("Error deleting account:", err));
        },
    },
};
</script>