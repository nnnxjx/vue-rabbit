<script setup>
const props=defineProps({
  //主标题
  title:String,
  //副标题
  subTitle:String
})
</script>

<template>
  <div class="home-panel">
    <div class="container">
      <div class="title">
        <!-- 主标题和副标题 -->
        <h3>{{ title }}</h3>
        <p>{{ subTitle }}</p>
      </div>
      <!-- 主体 -->
      <div class="content">
        <slot></slot>
      </div>
    </div>
  </div>
</template>


<style scoped lang="scss">
  .home-panel{
    background-color: #fff;

    .container{
      width:1240px;
      margin:0 auto;
      .title{
      display:flex;
      padding: 40px 3px;
     align-items: center;
    h3{
      font-size:32px;
      font-weight:400
    }
    p{
      margin:0px 0px 0px 20px;
      color:#999999;
      font-size: 16px;
    }
      }
    }
 }
  
</style>