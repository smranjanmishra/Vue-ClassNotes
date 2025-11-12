<template>
    <div class = "transactions">
        <h3>Recent Transactions</h3>
        <ul> 
            <li v-for="(txn, index) in transactions" :key="index">
                {{ txn.date }} -- {{ txn.description }}
                <span :class="{credit: txn.amount > 0, debit: txn.amount < 0}">
                    {{ txn.amount > 0 ? "+": "" }}${{ txn.amount }}
                </span>
            </li>
        </ul>
    </div>
</template>

<script>
    export default {
        name: "TransactionsList",
        props: {
            transactions: Array,
        },
    };
</script>

<style scoped>
.transactions ul {
    list-style: none;
    padding: 0;
}
.credit {
    color: green;
}
.debit {
    color: red;
}
</style>