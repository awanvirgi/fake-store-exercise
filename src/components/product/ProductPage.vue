<template>
    <error-page v-if="error"></error-page>
    <loading-page v-else-if="loading"></loading-page>
    <single-wrapper class="grid" v-else>
        <product-item-card v-for="product in products" :key="product.id" :product="product"></product-item-card>
    </single-wrapper>
</template>

<script>
import ProductItemCard from './ProductItemCard.vue';

export default {
    data() {
        return {
            products: [],
            loading: false,
            error: false
        }
    },
    async beforeMount() {
        this.loading = true
        this.error = false
        try {
            const response = await fetch(`https://fakestoreapi.com/products`)
            this.products = await response.json()
        } catch (Exception) {
            console.error(Exception);
            this.error = true
        }
        finally {
            this.loading = false
        }

    },
    components: {
        ProductItemCard
    }

}
</script>

<style scoped></style>