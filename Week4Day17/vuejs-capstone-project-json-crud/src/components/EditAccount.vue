<template>
    <div>
        <h2>Edit Account</h2>
        <form @submit.prevent="updateAccount">
            <label>
                Name:
                <input v-model="account.name" required />
            </label>
            <label>
                Balance:
                <input type="number" v-model.number="account.balance" required />
            </label>
            <button type="submit">Update</button>
        </form>
    </div>
</template>

<script>
import axios from "axios";

export default {
    props:["id"], // receive from route
    data() {
        return {
            account: { name: "", balance: 0 },
        };
    },
    created() {
        // Fetch account data to pre-fill form
        axios
        .get(`http://localhost:5000/accounts/${this.id}`)
        .then((res) => {
            this.account = res.data;
        })
        .catch((err) => console.error(err));
    },
    methods: {
        updateAccount() {
            // PUT request to update the account
            axios
            .put(`http://localhost:5000/accounts/${this.id}`, this.account)
            .then(() => {
                alert("Account updated successfully!");
                this.$router.push("/accounts"); // redirect back to list
            })
            .catch((err) => console.error(err));
        },
    },
};
</script>