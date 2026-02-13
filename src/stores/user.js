//管理用户的数据
import { ref } from "vue";
import { defineStore } from "pinia";
import { loginAPI } from '@/apis/user';
import { useCartStore } from "./cartStore";
import { mergeCartAPI } from "@/apis/cart";

export const useUserStore = defineStore('user',()=>{
  const cartStore=useCartStore()
  //用户数据state
  const userInfo=ref({})
  //定义获取接口数据的action
  const getUserInfo=async(data)=>{
    const res=await loginAPI(data)
    userInfo.value=res.result
    //合并购物车的操作
   await mergeCartAPI(cartStore.cartList.map(item=>
      {
      return {
        skuId:item.skuId,
      selected:item.selected,
      count:item.count
      }
    }))

    cartStore.updateNewList()
  }

//退出时清除用户信息
  const clearUserInfo =()=>{
    userInfo.value={}
    cartStore.clearCart()
  }
  //对象的格式return
  return {
    userInfo,
    getUserInfo,
    clearUserInfo
  }
},{
  persist:true
})