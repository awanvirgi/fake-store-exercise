<template>
    <base-item-card :imgScreen="product.image">
        <h1>{{ product.title }}</h1>
        <base-rating :rating="product.rating?.rate" :maxRating="5">{{ product.rating?.count }}</base-rating>
        <h2>${{ product.price }}</h2>
        <template #button>
            <base-button class="fill" :path="`/products/${product.id}`">View Detail</base-button>
        </template>
    </base-item-card>
</template>

<script>
export default {
    props: ['product']
}
</script>

<style scoped></style>