//购物车对应的接口
import request from '@/utils/http'

//加入购物车
export const addCartAPI=({skuId,count})=>{
  return request({
    url:'/member/cart',
    method:'post',
    data:{
      skuId,
      count
    }
  })
}

//获取购物车
export const getCartAPI=()=>{
  return request({
    url:'/member/cart'
  })
}


//删除购物车
export const delCartAPI=(ids)=>{
  return request({
    url:'/member/cart',
    method:'delete',
    data:{
      ids
    }
  })
}


//合并购物车
export const mergeCartAPI=(data)=>{
  return request({
    url:"/member/cart/merge",
    method:'post',
    data
  })
}

//修改购物车商品的选中状态和数量
export const udpateGoodAPI=({skuId,selected,count})=>{
  return request({
    url:`/member/cart/${skuId}`,
    method:'put',
    data:{
      selected,
      count
    }
  })
}

//修改购物车，全选或者反选
export const updateAllSelectedAPI=(selected,ids)=>{
  return request({
    url:"/member/cart/selected",
    method:'put',
    data:{
      selected,
      ids
    }
  })
}