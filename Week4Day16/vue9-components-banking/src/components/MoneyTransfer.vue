<template>
    <div class ="transfer-form">
        <h3>Transfer Money</h3>
        <form @submit.prevent="submitTransfer">
            <label>Recipient:</label>
            <input v-model="recipient" required />

            <label>Amount:</label>
            <input type="number" v-model.number="amount" min="1" required />

            <button type="submit">Send</button>
        </form>

        <p v-if="message">{{ message }}</p>
    </div>
</template>

<script>
export default{
    name: "MoneyTransfer",
    data() {
        return {
            recipient: "",
            amount: null,
            message: "",
        };
    },
    methods: {
        submitTransfer() {
            this.message = `Transferred $${this.amount} to ${this.recipient}`;
            this.$emit("transfer", {
                recipient: this.recipient,
                amount: this.amount,
            });
            this.recipient = "";
            this.amount = null;
        },
    },
};
</script>

<style scoped>
.transfer-form {
    margin-top: 20px;
    padding: 16px;
    border: 1px solid #ddd;
    border-radius: 8px;
}
button {
    margin-top: 10px;
    background: #007bff;
    color: #fff;
    border: none;
    padding: 8px 12px;
    border-radius: 4px;
}
</style>