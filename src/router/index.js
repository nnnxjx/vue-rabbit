//createRouter：创建路由实例
//createWebHistory：创建history的路由

import { createRouter, createWebHistory } from 'vue-router'
import Login from '@/views/login/index.vue'
import Layout from '@/views/layout/index.vue'
import Category from '@/views/category/index.vue'
import Home from '@/views/home/index.vue'
import subCategory from  '@/views/subCategory/index.vue'
import detail from '@/views/Detail/index.vue'
import cartList from '@/views/cartList/index.vue'
import checkOut from '@/views/checkOut/index.vue'
import pay from '@/views/pay/index.vue'
import payCallBack from '@/views/paycallback/index.vue'
import member from '@/views/member/index.vue' 
import userInfo from '@/views/member/components/userInfo.vue'
import userOrder from '@/views/member/components/userOrder.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
      {path:'/',component:Layout,
        children:[
          {path:'category/:id',component:Category},
          {path:'',component:Home},
          {path:'category/sub/:id' ,component:subCategory},
          {path:'detail/:id', component:detail},
          {path:'cartList',component:cartList},
          {path:'checkout',component:checkOut},
          {path:'pay',component:pay},
          {path:'paycallback',component:payCallBack},
          {path:'member',component:member,
            children:[
              {path:'',component:userInfo},
              {path:'user',component:userInfo},
              {path:'order',component:userOrder}
            ]
          }
        ]
      },
      {path:'/login',component:Login}
  ],
  //路由滚动行为的定制
  scrollBehavior(){
    return {
      top:0
    }
  }
})

export default router
