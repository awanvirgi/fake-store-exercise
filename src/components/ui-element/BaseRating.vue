<template>
    <div class="base-rating">
        <div class="rate">
            <i v-for="n in maxRating" :class="`fas fa-star ${n > Math.ceil(rating) ? '' : 'filled'}`" :key="n"></i>
        </div>
        <span class="detail">(<slot></slot>)</span>
    </div>
</template>

<script>
export default {
    props: {
        rating: {
            type: Number,
            required: true
        },
        maxRating: {
            type: Number,
            default: 5
        }
    },
}
</script>

<style scoped>
.base-rating {
    display: flex;
    margin: 10px 0;
}

.rate .filled {
    color: #f39c12;
}

.fa-star {
    margin-right: 5px;
}
</style>