<script setup >
import layoutHeader from './components/layoutHeader.vue';
import layoutNav from './components/layoutNav.vue';
import layoutFooter from './components/layoutFooter.vue';
import layoutFixed from './components/layoutFixed.vue';
  defineOptions({
    name:"layoutIndex"
  })
</script>

<template>
  <div>
    <layoutFixed></layoutFixed>
    <layoutHeader></layoutHeader>
    <layoutNav></layoutNav>
    <!-- 二级路由出口 -->
     <router-view></router-view>
     <layoutFooter></layoutFooter>
  </div>
</template>