<template>
    <base-list-item>
        <template #left>
            <h1>{{ fullname }}</h1>
            <div v-for="(value, propertyName) in {
                username: user.username,
                email: user.email
            }" :key="propertyName" class="item-details">
                <span>{{ propertyName }}: </span>
                <span>{{ value }}</span>
            </div>
        </template>
        <template #right>
            <base-button :path="`/users/${user.id}`" class="outline">Cart</base-button>
            <base-button :path="`/users/contact/${user.id}`" class="outline">Contact</base-button>
        </template>
    </base-list-item>
</template>

<script>
export default {
    props: ['user'],
    computed: {
        fullname() {
            return this.user.name?.firstname + ' ' + this.user.name?.lastname
        }
    }
}
</script>

<style scoped></style>