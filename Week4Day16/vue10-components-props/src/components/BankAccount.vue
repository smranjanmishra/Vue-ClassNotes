<template>
    <div class="account-card">
        <h3>{{ accountName }}</h3>
        <p>Account Number: {{ accountNumber }}</p>
        <p>Balance: ${{ balance.toFixed(2) }}</p>
        <p v-if="isActive" class="status-active">Status: Active</p>
        <p v-else class="status-inactive">Status: Inactive</p>
    </div>
</template>

<script>
export default {
    // Child Component
    // Define the props this component expects to receive from its parent
    props: {
        accountName: {
            type: String,
            required: true,
        },
        accountNumber: {
            type: String,
            required: true,
        },
        balance: {
            type: Number,
            default: 0,
        },
        isActive: {
            type: Boolean,
            default: false,
        },
    },
};
</script>

<style scoped>
.account-card {
    border: 1px solid #ccc;
    padding: 15px;
    margin-bottom: 15px;
    border-radius: 8px;
    background-color: #f9f9f9;
}
.status-active {
    color: green;
    font-weight: bold;
}
.status-inactive {
    color: red;
    font-weight: bold;
}
</style>