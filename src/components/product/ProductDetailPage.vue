<template>
    <the-double-wrapper v-if="!loading">
        <template #left>
            <img :src="product.image">
        </template>
        <template #right>
            <div>
                <base-button :isLink="true" :path="'/products'">Back To Product List</base-button>
            </div>
            <div>
                <h1>{{ product.title }}</h1>
                <h2>${{ product.price }}</h2>
                <div>
                    <base-rating :rating="parseFloat(product.rating?.rate)"
                        :maxRating="5">{{
                            product.rating?.rate }}</base-rating>
                    <div>
                        <span>TOTAL SOLD</span>
                        <span>{{ product.rating?.count + ' Unit(s)'}}</span>
                    </div>
                    <div>
                        <span>CATEGORY</span>
                        <span>{{ product.category }}</span>
                    </div>
                    <div>
                        <h3>DESCRIPTION</h3>
                        <p>{{ product.description }}</p>
                    </div>
                </div>
            </div>
        </template>
    </the-double-wrapper>
</template>

<script>
export default {

    props: {
        productId: String
    },
    data() {
        return {
            product: {},
            loading: false
        }
    },

    async beforeMount() {
        this.loading = true
        try {
            const response = await fetch(`https://fakestoreapi.com/products/${this.productId}`)
            this.product = await response.json();
        } finally {
            this.loading = false
        }
    },

}
</script>

<style scoped></style>