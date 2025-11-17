//分类数据相关的业务代码
import { getCategoryAPI } from '@/apis/category';
import { useRoute,onBeforeRouteUpdate } from 'vue-router';
import {ref} from 'vue'

export function useCategory(){
  //获取数据
const categoryData=ref({})


const route=useRoute()
// console.log(route);

//定义获取分类的函数
const getCategory=async(id=route.params.id)=>{
  const res=await getCategoryAPI(id)
  // console.log(res);
  categoryData.value=res.result
}


getCategory()


//期望在路由参数发送变化的时候，二级分类的接口可以重新发送
onBeforeRouteUpdate((to)=>{
  getCategory(to.params.id)
})

return {
  categoryData
}
}