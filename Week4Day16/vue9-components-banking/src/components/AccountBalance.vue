<template>
    <div class = "account-balance">
        <h2>Welcome, {{ customerName  }}</h2>
        <p>
            Your Balance: <strong>${{ balance.toFixed(2) }}</strong>
        </p>
    </div>
</template>

<script>
    export default {
        name:"AccountBalance",
        props: {
            customerName: String,
            balance: Number,
        },
    };
</script>

<style scoped>
    .account-balance {
        padding: 16x;
        background: #f2f7f9;
        border-radius: 8px;
    }
</style>