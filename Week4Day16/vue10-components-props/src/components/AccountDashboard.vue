<template>
    <div class="dashboard">
        <h2>My Bank Accounts</h2>
        <div v-if="accounts.length === 0">
            <p>Non accounts to display.</p>
        </div>
        <div v-else>
            <BankAccount
            v-for="account in accounts"
            :key="account.accountNumber"
            :account-name="account.name"
            :account-number="account.number"
            :balance="account.balance"
            :is-active="account.active"
        />
        </div>
    </div>
</template>

<script>
import BankAccount from './BankAccount.vue';

export default {
    components: {
        BankAccount,
    },
    data() {
        return {
            accounts: [
                {
                    name: "Primary Checking",
                    number: "1234567890",
                    balance: 1500.5,
                    active: true,
                },
                {
                    name: "Savings Account",
                    number: "098765321",
                    balance: 5234.75,
                    active: true,
                },
                {
                    name: "Credit Card",
                    number: "1122334455",
                    balance: -250.0,
                    active: false,
                },
            ]
        };
    },
};
</script>

<style scoped>
.dashboard {
    font-family: Arial, sans-serif;
    padding: 20px;
}
</style>