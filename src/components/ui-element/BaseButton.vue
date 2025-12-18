<template>
    <router-link v-if="isLink" :to="path" class="base-button">
        <slot></slot>
    </router-link>
    <button v-else type="button" @click="goTo" class="base-button">
        <slot></slot>
    </button>

</template>

<script>
export default {
    props: {
        path: String,
        isLink:Boolean
    },
    methods: {
        goTo() {
            this.$router.push(this.path)
        }
    }
}
</script>

<style scoped>
.base-button {
    border: none;
    display: inline-block;
    box-sizing: border-box;
    font-weight: bold;
    color: #1e90ff;
    margin-left: 8px;
    cursor: pointer;
    background-color: transparent;
}

.base-button.outline {
    border: solid #1e90ff 1px;
    width: 90px;
    padding: 8px 0;
    text-align: center;
    border-radius: 30px;
    background-color:transparent;
}

.base-button:first-child {
    margin-left: 0;
}

.base-button.outline:hover {
    background-color: #1e90ff;
    color: white;
}

.base-button.fill {
    background-color: #546de5;
    color: white;
    border-radius: 6px;
    font-size: 14px;
    width: 100%;
    padding: 8px 0;
    text-align: center;
}
</style>