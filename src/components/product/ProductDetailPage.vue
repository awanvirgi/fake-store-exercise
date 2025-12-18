<template>
    <error-page v-if="error"></error-page>
    <loading-page v-else-if="loading"></loading-page>
    <the-double-wrapper v-else>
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
                    <base-rating :rating="product.rating?.rate" :maxRating="5">
                        {{ product.rating?.rate }}
                    </base-rating>
                    <div>
                        <span>TOTAL SOLD</span>
                        <span>{{ `${product.rating?.count} Unit(s)` }}</span>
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
            loading: false,
            error: false
        }
    },

    async beforeMount() {
        this.loading = true
        this.error = false
        try {
            const response = await fetch(`https://fakestoreapi.com/products/${this.productId}`)
            this.product = await response.json();
        } catch (Exception) {
            console.error(Exception)
            this.error = true
        }
        finally {
            this.loading = false
        }
    },

}
</script>

<style scoped></style>