import httpInstance from "@/utils/http"

//获取轮播图的数据
export const getBannerAPI=(distributionSite)=>{
  return httpInstance({
    url:"/home/banner",
    params:{
      distributionSite
    }
  })
}


//获取商品的数据
export const getGoodsAPI=()=>{
  return httpInstance({
    url:'/home/goods'
  })
}