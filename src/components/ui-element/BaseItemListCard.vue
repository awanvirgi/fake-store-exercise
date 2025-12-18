<template>
    <div class="base-item-list-card">
        <div class="left">
            <div class="image-container">
                <img :src="imageUrl">
            </div>
            <div class="detail">
                <slot name="left"></slot>
            </div>
        </div>
        <div class="right">
            <slot name="right"></slot>
        </div>
    </div>
</template>
<script>
export default {
    props: {
        imageUrl: String,
    },
}
</script>

<style scoped>
.base-item-list-card {
    display: flex;
    justify-content: space-between;
    border-bottom: solid 1px #bdc3c7;
    margin-bottom: 20px;
    padding: 20px 0 10px 0;
}

.left {
    display: flex;
}

.image-container {
    width: 100px;
    height: 90px;
    text-align: center;
    overflow: hidden;
}

.image-container :deep(img) {
    height: 70px;
}

.detail {
    font-size: 14px;
    width: 390px;
}

.right {
    color: #546de5;
}

:deep(h1) {
    margin-bottom: 10px;
    font-size: inherit;
}

:deep(div>span:last-child){
    font-weight: bold;
    margin-left: 5px;
}
</style>