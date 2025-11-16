//新鲜好物的获取

import httpInstance from "@/utils/http";

export const getNewAPI=(limit)=>{
  return httpInstance({
    url:'/home/new',
    params:{
      limit
    }
  })
}