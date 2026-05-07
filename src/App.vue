<template>
  <div id="app" dir="rtl" class="main">
    <Header/>
    <router-view></router-view>
    <Footer/>
  </div>
</template>

<script>
import Header from './components/Header.vue';
import Footer from './components/Footer.vue';


export default {
  name: 'app',
  components: {
    Header,
    Footer,
  },
};
</script>

<style>
.main{
    height:100lvh;
    display: flex;
    flex-direction: column;
    width: 1000px;
    margin: auto;
    position: relative;
}
#app {
  font-family: 'Avenir', Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
}
</style>
