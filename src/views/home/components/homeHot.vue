<script setup>
import { getHotAPI } from '@/apis/hot';
import homePanel from './homePanel.vue';
import { ref } from 'vue';

const newList=ref([])
 const getHotList=async()=>{
  const res=await getHotAPI()
  // console.log(res);
  newList.value=res.result
 }
 getHotList()
</script>

<template>
  <div>
    <homePanel title="人气推荐" subTitle="人气爆款 不容错过">
        <ul class="goods-list">
          <li v-for="item in newList" :key="item.id">
            <RouterLink to="/">
              <img v-img-lazy="item.picture" alt="">
              <p class="name">{{ item.title }}</p>
              <p class="desc">{{ item.alt }}</p>
            </RouterLink>
          </li>
        </ul>
    </homePanel>
  </div>
</template>


<style scoped lang="scss">
ul{
      display: flex;
      justify-content: space-between;

      li{
        height: 406px;
        text-align: center;
        transition: all 0.3s;
        width: 306px;
        background-color: #fff;
        img{
          width: 306px;
          height: 306px;
        }
        .name{
          padding-top: 12px;
          font-size: 22px;
          text-overflow: ellipsis;
          overflow: hidden;
          white-space: nowrap;
        }
        .desc{
          padding-top: 12px;
          font-size: 18px;
          color:#999999;
        }

        &:hover{
          box-shadow: 0 3px 8px rgba(0,0,0,0.2);
          transform: translate3d(0, -3px, 0);
        }
      }
}
</style>