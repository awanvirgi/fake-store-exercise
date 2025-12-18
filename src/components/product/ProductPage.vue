<template>
    <single-wrapper class="grid" v-if="!loading">
        <base-item-card v-for="product in products" :key="product.id" :imgScreen="product.image">
            <h1>{{ product.title }}</h1>
            <base-rating :rating="product.rating?.rate" :maxRating="5">{{ product.rating?.count }}</base-rating>
            <h2>${{ product.price }}</h2>
            <template #button>
                <base-button class="fill" :path="`/products/${product.id}`">View Detail</base-button>
            </template>
        </base-item-card>
    </single-wrapper>
</template>

<script>
export default {
    data() {
        return {
            products: [],
            loading: false
        }
    },
    async beforeMount() {
        this.loading = true
        try {
            const response = await fetch(`https://fakestoreapi.com/products`)
            this.products = await response.json()
        } finally {
            this.loading = false
        }

    },

}
</script>

<style scoped></style>