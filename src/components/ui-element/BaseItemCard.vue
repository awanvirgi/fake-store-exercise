<template>
    <div class="base-item-card">
        <div class="screen">
            <img :src="imgScreen">
        </div>
        <div class="info">
            <slot></slot>
        </div>
        <div class="link-container">
            <slot name="button"></slot>
        </div>
    </div>
</template>

<script>
export default {
    props: {
        imgScreen: {
            type: String,
            required: true
        }
    }
}
</script>

<style scoped>
.base-item-card {
    background-color: white;
    min-width: 180px;
    border-radius: 6px;
    border: solid 1px #bdc3c7;
    box-shadow: 0 4px 8px 0 #bdc3c7;
    display: flex;
    flex-flow: column;
    justify-content: space-between;
}

.screen {
    overflow: hidden;
    height: 168px;
    box-sizing: border-box;
    display: flex;
    justify-content: center;
    align-items: center;
}

img {
    display: inline-block;
    height: 100px;
    line-height: 150px;
}

.info {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 0 15px;
    font-size: 14px;
    text-align: center;
}

:deep(h1) {
    font-weight: bold;
    font-size: 12px;
    height: 28px;
    overflow: hidden;
}

:deep(h2) {
    font-weight: bold;
    font-size: inherit;
    color: #1e90ff;
    margin: 0;
}

.link-container {
    padding: 5px;
}

.link-container>:deep(a){
    margin: 0;
    margin-bottom: 2px;
}
</style>