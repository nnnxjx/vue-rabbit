<script setup >
import layoutHeader from './components/layoutHeader.vue';
import layoutNav from './components/layoutNav.vue';
import layoutFooter from './components/layoutFooter.vue';
  defineOptions({
    name:"layoutIndex"
  })
</script>

<template>
  <div>
    <layoutHeader></layoutHeader>
    <layoutNav></layoutNav>
    <!-- 二级路由出口 -->
     <router-view></router-view>
     <layoutFooter></layoutFooter>
  </div>
</template>