<template>
    <error-page v-if="error"></error-page>
    <loading-page v-else-if="loading"></loading-page>
    <single-wrapper v-else>
        <base-list-item>
            <template #left>
                <h1>{{ fullname }}</h1>
                <div v-for="(value, propertyName) in { username: user.username, email: user.email }" :key="propertyName"
                    class="item-details">
                    <span>{{ propertyName }}: </span>
                    <span>{{ value }}</span>
                </div>
            </template>
            <template #right>
                <base-button :isLink="true" :path="`/users`" class="outline">Back</base-button>
            </template>
        </base-list-item>
        <user-cart-container v-for="cart in carts" :key="cart.id" :cart="cart">
            <user-product-in-cart v-for="productInCart in cart?.products" :key="productInCart.productId"
                :cartDetail="productInCart">
            </user-product-in-cart>
        </user-cart-container>
    </single-wrapper>
</template>

<script>
import UserCartContainer from './UserCartContainer.vue';
import UserProductInCart from './UserProductInCart.vue';

export default {
    props: {
        userId: String
    },
    data() {
        return {
            user: {},
            carts: [],
            loading: false,
            error: false
        }
    },
    computed: {
        fullname() {
            return this.user.name?.firstname + ' ' + this.user.name?.lastname
        },
    },
    async beforeMount() {
        this.loading = true
        this.error = false
        try {
            const [userResponse, cartsResponse] = await Promise.all([
                fetch(`https://fakestoreapi.com/users/${this.userId}`),
                fetch(`https://fakestoreapi.com/carts/user/${this.userId}`)
            ])
            const [userData, cartsData] = await Promise.all([
                userResponse.json(),
                cartsResponse.json()
            ])
            this.user = userData
            this.carts = cartsData
        } catch (Exception) {
            console.error(Exception)
            this.error = true
        } finally {
            this.loading = false
        }

    },
    components: {
        UserProductInCart,
        UserCartContainer
    }
}
</script>

<style scoped></style>