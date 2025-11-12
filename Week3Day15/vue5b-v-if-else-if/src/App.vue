<template>
  <div class="account-type-info">
    <h2>Account Information</h2>

    <!--Dropdown to select account type-->
    <label>Select Account Type:</label>
    <select v-model="accountType">
      <option disabled value="">--Choose Account Type--</option>
      <option>Savings</option>
      <option>Current</option>
      <option>Loan</option>
    </select>

    <hr />

    <!--v-switch-like structure using v-if / v-else-if / v-else -->
    <div v-if="accountType==='Savings'">
      <h3>Savings Account</h3>
      <p>Interest Rate: <strong>4%</strong>per annum</p>
      <p>Minimum Balance Required: ₹5000</p>
    </div>

    <div v-else-if="accountType==='Current'">
      <h3>Current Account</h3>
      <p>Interest Rate: <strong>0%</strong>per annum</p>
      <p>Unlimited transactions for businesses</p>
    </div>

    <div v-else-if="accountType==='Loan'">
      <h3>Loan Account</h3>
      <p>Interest Rate: <strong>9.5%</strong>per annum</p>
      <p>Repayment tunure upto 10 years</p>
    </div>

    <div v-else>
      <p>Please select an account type to view details.</p>
    </div>
  </div>
</template>

<script>
export default {
  name: "AccountTypeInfo",
  data() {
    return {
      accountType: "", // Default empty selection
    };
  },
};
</script>

<style>
.account-type-info {
  background: #f8f9fa;
  padding: 20px;
  border-radius: 12px;
  width: 350px;
  font-family: Arial, sans-serif;
}
select {
  margin-top: 10px;
  padding: 5px;
  border-radius: 6px;
}
h3 {
  color: #007bff;
}
</style>