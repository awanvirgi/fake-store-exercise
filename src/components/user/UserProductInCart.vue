<template>
    <base-item-list-card v-if="!loading" :imageUrl="product?.image">
        <template #left>
            <h1>
                <base-button :path="`/products/${cartDetail.productId}`" :isLink="true">{{ product.title }}</base-button>
            </h1>
            <div class="quantity">Qty: <span>{{ cartDetail.quantity }}</span></div>
            <div class="unit-price">Unit Price: <span>{{ '$' + product.price }}</span></div>
        </template>
        <template #right>
            Total: {{ '$' + total() }}
        </template>
    </base-item-list-card>
</template>

<script>
export default {
    props: {
        cartDetail: Object
    },
    data() {
        return {
            product: {},
            loading: false
        }
    },
    methods: {
        total() {
            return this.product.price * this.cartDetail.quantity
        }
    },
    async beforeMount() {
        this.loading = true
        try {
            const response = await fetch(`https://fakestoreapi.com/products/${this.cartDetail?.productId}`)
            this.product = await response.json()
        } finally {
            this.loading = false
        }

    },

}
</script>

<style scoped></style>