<script setup>
 import { getNewAPI } from '@/apis/new';
import homePanel from './homePanel.vue';
import { ref } from 'vue';

const newList=ref([])
 const getNewList=async()=>{
  const res=await getNewAPI()
  // console.log(res);
  newList.value=res.result
 }
 getNewList()
</script>

<template>
  <div>
    <homePanel title="新鲜好物" subTitle="新鲜出炉 品质靠谱">
        <ul class="goods-list">
          <li v-for="item in newList" :key="item.id">
            <RouterLink :to="`/detail/${item.id}`">
              <img v-img-lazy="item.picture"  alt="">
              <p class="name">{{ item.name }}</p>
              <p class="price">￥{{ item.price }}</p>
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
        background-color: #f0f9f4;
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
        .price{
          padding-top: 12px;
          font-size: 18px;
          color:#cf4444;
          font-size: 22px;
        }

        &:hover{
          box-shadow: 0 3px 8px rgba(0,0,0,0.2);
          transform: translate3d(0, -3px, 0);
        }
      }
}
</style>