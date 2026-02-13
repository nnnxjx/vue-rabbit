import httpInstance from "@/utils/http";

//获取二级分类列表
export const getSubCategoryAPI=(id)=>{
  return httpInstance({
    url:'/category/sub/filter',
    params:{
      id
    }
  })
}



/**
 * @description: 获取导航数据
 * @data { 
     categoryId: 1005000 ,
     page: 1,
     pageSize: 20,
     sortField: 'publishTime' | 'orderNum' | 'evaluateNum'
   } 
 * @return {*}
 */
//获取对应二级分类的商品列表
export const getSubCategoryGoodsAPI =(data)=>{
  return httpInstance({
    url:'/category/goods/temporary',
    method:'post',
    data
  })
}

