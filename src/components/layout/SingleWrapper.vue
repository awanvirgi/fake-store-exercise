<template>
    <main>
        <slot></slot>
    </main>
</template>

<script>
export default {

}
</script>

<style scoped>
main {
    width: 750px;
    margin: 140px auto 0 auto;
}

main.grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    grid-auto-rows: 330px;
    grid-gap: 15px;
}

</style>