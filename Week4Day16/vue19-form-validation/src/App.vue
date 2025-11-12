<template>
  <div>
    <h1>Bank Registration Form</h1>

    <form @submit.prevent="handleSubmit">
      <div>
        <label>Name:</label>
        <input v-model="form.name" type="text" />
        <span v-if="errors.name" class="error">{{ errors.name }}</span>
      </div>

      <div>
        <label>Email:</label>
        <input v-model="form.email" type="email" />
        <span v-if="errors.email" class="error">{{ errors.email }}</span>
      </div>

      <div>
        <label>Password:</label>
        <input v-model="form.password" type="password" />
        <span v-if="errors.password" class="error">{{ errors.password }}</span>
      </div>

      <div>
        <label>
          <input type="checkbox" v-model="form.agree" />
          I agree to terms
        </label>
        <span v-if="errors.agree" class="error">{{ errors.agree }}</span>
      </div>

      <button type="submit">Submit</button>
    </form>

    <div v-if="submitted">
      <h2>Submitted Data</h2>
      <pre>{{ form }}</pre>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      form: {
        name: "",
        email: "",
        password: "",
        agree: false,
      },
      errors: {},
      submitted: false,
    };
  },
  methods: {
    validateForm() {
      this.errors = {}; //creatinig errors as object for current form

      if (!this.form.name) {
        // like this.form.name==""
        this.errors.name = "You must enter name.";
      }
      if (!this.form.email.includes("@")) {
        this.errors.email = "You must enter a valid email.";
      }
      if (this.form.password.length < 6) {
        this.errors.password = "Password must be at least 6 characters.";
      }
      if (!this.form.agree) {
        this.errors.agree = "You must agree before submitting the form.";
      }

      return Object.keys(this.errors).length === 0;
    },
    handleSubmit() {
      if (this.validateForm()) {
        this.submitted = true;
      }
    },
  },
};
</script>

<style>
.error {
  color: red;
  font-size: 0.9em;
  margin-left: 10px;
}
</style>
