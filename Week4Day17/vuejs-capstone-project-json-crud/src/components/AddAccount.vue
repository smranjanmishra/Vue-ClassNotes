<template>
    <div>
        <h2>Add New Account</h2>
        <form @submit.prevent="addAccount">
            <input v-model="account.name" placeholder="Customer Name" required> />
            <input v-model="account.type" placeholder="Account Type" required> />
            <input
             v-model.number="account.balance"
             type="number"
             placeholder="Balance"
             required
            />
            <button type="submit">Add</button>
        </form>
    </div>
</template>

<script>
import axios from "axios"

export default {
    data() {
        return {
            account: { name:"", type: "", balance: 0 },
        };
    },
    methods: {
        async addAccount() {
            await axios.post("https://localhost:5000/accounts", this.account);
            this.$router.push("/");
        },
    },
};
</script>