<template>
    <base-list-container>
        <h3>
            DATE: <span>{{ formaterDate }}</span>
        </h3>
        <slot></slot>
    </base-list-container>
</template>

<script>

export default {
    props: ['cart'],
    computed: {
        formaterDate() {
            return this.cart.date?.split("T")[0]
        }
    }
}
</script>

<style scoped></style>