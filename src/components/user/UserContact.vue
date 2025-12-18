<template>
    <error-page v-if="error"></error-page>
    <loading-page v-else-if="loading"></loading-page>
    <user-contact-dialog v-else :user="user"></user-contact-dialog>
</template>

<script>
import UserContactDialog from './UserContactDialog.vue';

export default {
    data() {
        return {
            user: {},
            loading: false,
            error: false
        }
    },
    props: {
        userId: String,
    },
    async beforeMount() {
        this.loading = true
        this.error = false
        try {
            const response = await fetch(`https://fakestoreapi.com/users/${this.userId}`);
            this.user = await response.json()
        } catch (Exception) {
            console.error(Exception)
            this.error = true
        } finally {
            this.loading = false
        }
    },
    components: {
        UserContactDialog
    }

}
</script>

<style scoped></style>