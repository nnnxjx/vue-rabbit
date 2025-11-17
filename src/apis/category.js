import httpInstance from "@/utils/http";


//获取对应一级分类的二级分类列表
export const getCategoryAPI=(id)=>{
  return httpInstance({
    url:'/category',
    params:{
      id
    }
  })
}