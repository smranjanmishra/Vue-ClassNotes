<template>
  <div class="transfer">
    <h3>Transfer Money</h3>
    <form @submit.prevent="makeTransfer">
      <label>Recipient:</label>
      <input v-model="recipient" placeholder="Enter recipient name" />

      <label>Amount:</label>
      <input type="number" v-model.number="amount" placeholder="Enter amount" />

      <button type="submit">Send</button>
    </form>

    <p v-if="message">{{ message }}</p>
  </div>
</template>

<script>
export default {
  data() {
    return {
      recipient: "",
      amount: null,
      message: "",
    };
  },
  methods: {
    makeTransfer() {
      this.message = `Send $${this.amount} to ${this.recipient}`;
      this.recipient = "";
      this.amount = null;
    }, 
  },
};
</script>