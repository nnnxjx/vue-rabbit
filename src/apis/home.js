import httpInstance from "@/utils/http"

//获取轮播图的数据
export const getBannerAPI=(distributionSite)=>{
  return httpInstance({
    url:"/home/banner",
    distributionSite
  })
}