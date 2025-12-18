<template>
    <single-wrapper v-if="!loading">
        <base-list-item v-for="{ id, name, email, username } in users" :key="id">
            <template #left>
                <h1>{{ name.firstname + ' ' + name.lastname }}</h1>
                <div v-for="(value, propertyName) in { username, email }" :key="propertyName" class="item-details">
                    <span>{{ propertyName }}: </span>
                    <span>{{ value }}</span>
                </div>
            </template>
            <template #right>
                <base-button :path="`/users/${id}`" class="outline">Cart</base-button>
                <base-button :path="`/users/contact/${id}`" class="outline">Contact</base-button>
            </template>
        </base-list-item>
    </single-wrapper>
    <teleport to="body">
        <router-view name="popUpDialog"></router-view>
    </teleport>
</template>

<script>

export default {
    data() {
        return {
            users: [],
            loading: false
        }
    },
    async beforeMount() {
        this.loading = true
        try {
            const response = await fetch(`https://fakestoreapi.com/users`);
            this.users = await response.json()
        } finally {
            this.loading = false
        }

    }

}
</script>

<style scoped></style>