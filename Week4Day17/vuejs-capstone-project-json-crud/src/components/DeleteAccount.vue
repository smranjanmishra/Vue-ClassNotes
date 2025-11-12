<template>
    <div>
        <h2>Delete Account</h2>
    </div>
</template>

<script>
import axios from "axios";

export default {
    data() {
        return {
            account: null,
        };
    },
    async created() {
        const res = await axios.get(
            `http://localhost:5000/accounts/${this.$route.params.id}`
        );
        this.account = res.data;
    },
    methods: {
        async deleteAccount() {
            await axios.delete(
                `http://localhost:5000/accounts/${this.$route.params.id}`
            );
            this.$router.push("/");
        },
    },
};
</script>