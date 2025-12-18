<template>
  <the-header></the-header>
  <router-view></router-view>
</template>

<script>
import TheHeader from './components/layout/TheHeader.vue';
export default {
  components: {
    TheHeader,
  },
}
</script>

<style>
@font-face {
  font-family: 'OpenSans';
  src: url(./assets/fonts/OpenSans-Regular.ttf) format('truetype');
}

body {
  font-family: 'OpenSans';
  background-color: #dfe4ea;
  color: #4b6584;
  min-width: 900px;
}
</style>
