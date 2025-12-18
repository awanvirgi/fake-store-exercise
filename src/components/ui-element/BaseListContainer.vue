<template>
    <div class="cart-container">
        <slot></slot>
    </div>
</template>

<script>
export default {
    props:{
        date:String
    }
}
</script>

<style scoped>
.cart-container {
    background-color: white;
    margin-bottom: 8px;
    padding: 20px;
    box-sizing: border-box;
    border-radius: 6px;
    box-shadow: 0 4px 8px 0 #bdc3c7;
}
</style>