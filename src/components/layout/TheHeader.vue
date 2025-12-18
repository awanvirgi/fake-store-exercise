<template>
    <nav>
        <div class="center">
            <navigasi-link :path="'/users'">USERS</navigasi-link>
            <h1>
                <strong>FAKE</strong> Products
            </h1>
            <navigasi-link :path="'/products'">PRODUCTS</navigasi-link>
        </div>
    </nav>
</template>

<script>
import NavigasiLink from './NavigasiLink.vue';

export default {
    components: {
        NavigasiLink
    },
}
</script>

<style scoped>
nav {
    background-color: white;
    border-bottom: 1px solid #bdc3c7;
    box-shadow: 0 2px 5px #95a5a6;
    text-align: center;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    min-width: 900px;
}

.center {
    display: inline-flex;
    padding: 25px 0;
    gap: 60px;
    font-size: 16px;
}

h1 {
    margin: 0;
    font-size: 24px;
    font-weight: normal;
    height: 30px;
    line-height: 40px;
}

h1>strong {
    color: #1e90ff;
    font-weight: bold;
}
</style>