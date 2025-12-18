<template>
    <main class="the-double-wrapper">
        <div class="left">
            <slot name="left"></slot>
        </div>
        <div class="right">
            <slot name="right"></slot>
        </div>
    </main>
</template>

<script>
export default {

}
</script>

<style scoped>
.the-double-wrapper {
    width: 70%;
    min-width: 800px;
    margin: 140px auto 0 auto;
    display: flex;
    background-color: white;
    border-radius: 6px;
    border: solid 1px #bdc3c7;
    box-shadow: 0 4px 8px 0 #bdc3c7;
}

.left {
    min-width: 500px;
    height: 620px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-right: solid 1px #bdc3c7;
    overflow: hidden;
}

.left>img {
    width: 380px;
}

.right {
    overflow: auto;
    padding: 0 30px;
    display: flex;
    flex-direction: column;
    justify-content: center;
}

.right :deep(h1) {
    font-size: 24px;
    margin-top: 35px;
    margin-bottom: 10px;
}

.right :deep(h2) {
    color: #546de5;
    font-size: 20px;
    margin-bottom: 20px;
}

.right :deep(h3),
.right :deep(div) {
    font-size: 14px;
    margin-bottom: 8px;
}

.right :deep(div>span) {
    display: inline-block;
}

.right :deep(div>h3),
.right :deep(div>span:first-child) {
    width: 85px;
    font-weight: bold;
}

.right :deep(div>div:last-child) {
    margin-top: 30px;
}

:deep(div>p) {
    font-size: 16px;
    margin: 0;
}
</style>