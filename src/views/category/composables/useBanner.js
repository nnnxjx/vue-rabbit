//Banner相关的业务代码
import {ref} from 'vue'
import { getBannerAPI } from '@/apis/home'

export function useBanner (){
  const bannerList=ref([])

  const getBanner=async()=>{
  const res=await getBannerAPI(2)
  // console.log(res);
  bannerList.value=res.result
}

  getBanner()


  return {
    bannerList
  }
}