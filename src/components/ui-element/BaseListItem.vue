<template>
    <div class="base-list-item">
        <div class="left">
            <slot name="left"></slot>
        </div>
        <div class="right">
            <slot name="right"></slot>
        </div>
    </div>
</template>

<script>
export default {
}
</script>

<style scoped>
.base-list-item {
    background-color: white;
    margin-bottom: 30px;
    padding: 20px;
    box-sizing: border-box;
    border-radius: 6px;
    box-shadow: 0 4px 8px 0 #bdc3c7;
    display: flex;
    justify-content: space-between;
    font-size: 14px;
}

:deep(h1) {
    font-size: 18px;
    text-transform: capitalize;
    font-weight: bold;
    margin-bottom: 15px;
}

.base-list-item>div>:deep(div span:first-child) {
    color: #686de0;
    margin-right: 5px;
}
</style>