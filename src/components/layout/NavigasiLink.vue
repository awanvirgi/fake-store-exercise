<template>
    <router-link :to="path" class="navigasi-link">
        <slot></slot>
    </router-link>
</template>

<script>
export default {
    props: {
        path: {
            type: String,
            required: true
        }
    },
}
</script>

<style scoped>
.navigasi-link:hover,
a.router-link-active {
    border-bottom: solid #1e90ff 4px;
}

.navigasi-link {
    height: 40px;
    line-height: 40px;
    box-sizing: border-box;
    color: #4b6584;
    text-decoration: none;
}

</style>