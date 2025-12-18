<template>
    <single-wrapper v-if="!loading">
        <base-list-item >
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

        <base-list-container v-for="cart in carts" :key="cart.id">
            <h3>
                DATE: <span>{{ formaterDate(cart.date) }}</span>
            </h3>
            <user-product-in-cart v-for="productInCart in cart.products" :key="productInCart.productId"
                :cartDetail="productInCart">
            </user-product-in-cart>
        </base-list-container>
    </single-wrapper>
</template>

<script>
import UserProductInCart from './UserProductInCart.vue';

export default {
    props: {
        userId: String
    },
    data() {
        return {
            user: {},
            carts: [],
            loading: false
        }
    },
    methods: {
        formaterDate(date) {
            return date.split("T")[0]
        }
    },
    computed: {
        fullname() {
            return this.user.name?.firstname + ' '+ this.user.name?.lastname
        },
    },
    async beforeMount() {
        this.loading = true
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
        } finally {
            this.loading = false
        }

    },
    components: {
        UserProductInCart
    }
}
</script>

<style scoped></style>