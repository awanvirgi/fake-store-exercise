<template>
    <error-page v-if="error"></error-page>
    <loading-page v-else-if="loading"></loading-page>
    <single-wrapper v-else>
        <user-list-item v-for="user in users" :key="user.id" :user="user"></user-list-item>
    </single-wrapper>
    <teleport to="body">
        <router-view name="popUpDialog"></router-view>
    </teleport>
</template>

<script>
import UserListItem from './UserListItem.vue';


export default {
    data() {
        return {
            users: [],
            loading: false,
            error: false
        }
    },
    async beforeMount() {
        this.loading = true
        this.error = false
        try {
            const response = await fetch(`https://fakestoreapi.com/users`);
            this.users = await response.json()
        } catch (Exception) {
            console.error(Exception)
            this.error = true
        } finally {
            this.loading = false
        }

    },
    components: {
        UserListItem
    }

}
</script>

<style scoped></style>