//封装购物车模块
import { computed, ref } from "vue";
import { defineStore } from "pinia";
import { addCartAPI, delCartAPI, getCartAPI,udpateGoodAPI, updateAllSelectedAPI } from "@/apis/cart";
import { useUserStore } from "./user";


export const useCartStore=defineStore('cart',()=>{
  const userStore=useUserStore()
  const isLogin=computed(()=>userStore.userInfo.token)
  //changeCount用的
  let timer=null
  //state-cartList
  const cartList=ref([])

  //action -addCart
  //添加商品
  const addCart=async(good)=>{
    if(isLogin.value){
      //登录之后的加入购物车逻辑
      await addCartAPI(good)      
      updateNewList()
    }else{
      //购物车添加操作
    //已经添加了，count加
    //没添加，push
    //思路：传过来的对象的skuid和cartList中也没有匹配的，有的就说明添加过
    const item=cartList.value.find(item=>item.skuId===good.skuId)
    if(item){
      //添加过了
      item.count+=good.count
    }else{
      //没有添加过这个商品
      cartList.value.push(good)
    }
    }
  }

  //删除对应的商品
  const delCart=async (skuId)=>{
    if(isLogin.value){
      //登录了
      await delCartAPI([skuId])
      updateNewList()
    }else{
      cartList.value=cartList.value.filter(good=>good.skuId!==skuId)
    }
  }
  //清除商品
  const clearCart=()=>{
    cartList.value=[]
  }

  //获取最新购物车列表action
  const updateNewList= async()=>{
    const res=await getCartAPI()
    cartList.value=res.result
  }

  //修改服务器中的单个商品数字或者选择
  const changeGood=async(good)=>{
    if(isLogin.value){
      await udpateGoodAPI(good)
    }
  }

  //修改服务器的全选/反选
  const changeALlSelected= async(selected)=>{
    if(isLogin.value){
      await updateAllSelectedAPI(selected,cartList.value.map(item=>item.skuId))
    }
  }


  //单选功能
  const singleCheck=(good,selected)=>{
    const item=cartList.value.find(i=>i.skuId===good.skuId)
    item.selected=selected
  }

  //点击全选框的业务逻辑
  const handleAllSelected =(selected)=>{
    cartList.value.forEach(item=>item.selected=selected)
  }


  //商品数量的变化
  const changeCount=  (good,count)=>{
      //没有登录
      const item=cartList.value.find(i=>i.skuId===good.skuId)
    //本地的数据更新
    item.count=count


     if(isLogin.value){
      //登陆的
      //防抖防止频繁发请求
      if(timer)clearTimeout(timer)
      timer=setTimeout( async ()=>{
        await udpateGoodAPI(good)
      },300)
    }
  }
  //getters
  //总价格
  const totalPrice=computed(()=>cartList.value.reduce((sum,item)=>sum+item.price*item.count,0).toFixed(2))

  //总个数
  const totalCount=computed(()=>cartList.value.reduce((sum,item)=>sum+item.count,0))


  //全选框的值
  const allSelected=computed(()=>cartList.value.every(item=>item.selected))

  //选择的cartList
  const selectedCartList=computed(()=>cartList.value.filter(item=>item.selected))

  //选择的商品总数
  const selectedTotalCount=computed(()=>selectedCartList.value.reduce((sum,item)=>sum+item.count,0))

  //选中的商品价格
  const selectedTotalPrice=computed(()=>selectedCartList.value.reduce((sum,item)=>sum+item.count*item.price,0).toFixed(2))


  return {
    cartList,
    addCart,
    delCart,
    totalPrice,
    totalCount,
    singleCheck,
    allSelected,
    handleAllSelected,
    selectedTotalCount,
    selectedTotalPrice,
    selectedCartList,
    clearCart,
    updateNewList,
    changeGood,
    changeALlSelected,
    changeCount
  }
},{
  persist:true
})