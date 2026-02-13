//分类数据相关的业务代码
import { getCategoryAPI } from '@/apis/category';
import { useRoute,onBeforeRouteUpdate } from 'vue-router';
import {ref,watch} from 'vue'

export function useCategory(){
  //获取数据
const categoryData=ref({})



const route=useRoute()


//定义获取分类的函数
const getCategory=async(id = route.params.id)=>{
  const res=await getCategoryAPI(id)
  categoryData.value=res.result
}


getCategory()


//期望在路由参数变化的时候，分类的接口可以重新发送
onBeforeRouteUpdate((to)=>{
  getCategory(to.params.id)
})


return {
  categoryData
}
}