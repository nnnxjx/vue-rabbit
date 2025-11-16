import { ref } from 'vue'
import { defineStore } from 'pinia'
import { getCategoryAPI } from '@/apis/layout'
export const useCatgoryStore = defineStore('category', () => {
  //导航列表的逻辑
  //state
  const categoryList=ref([])

  //action 获取导航数据的方法
  const getCategory= async()=>{
  const res=await getCategoryAPI()
  categoryList.value=res.result
  // console.log(res.result);
  
  }


  return {
    categoryList,
    getCategory
  }
})
