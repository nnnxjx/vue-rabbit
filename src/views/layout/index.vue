<script setup >
import layoutHeader from './components/layoutHeader.vue';
import layoutNav from './components/layoutNav.vue';
import layoutFooter from './components/layoutFooter.vue';
import layoutFixed from './components/layoutFixed.vue';
import { useCatgoryStore } from '@/stores/category';
  defineOptions({
    name:"layoutIndex"
  })

  const categoryStore=useCatgoryStore()
  //获取分类数据
  categoryStore.getCategory()
</script>

<template>
  <div>
    <layoutFixed></layoutFixed>
       <layoutNav></layoutNav>
    <layoutHeader></layoutHeader>
    <!-- 二级路由出口 -->
     <!-- <router-view :key="$route.params.id"></router-view> -->
      <router-view></router-view>
     <layoutFooter></layoutFooter>
  </div>
</template>