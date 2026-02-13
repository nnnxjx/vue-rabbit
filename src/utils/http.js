import axios from 'axios'
import { ElMessage } from 'element-plus'
import { useUserStore } from '@/stores/user'
import 'element-plus/theme-chalk/el-message.css'
import router from '@/router'
//axios的实例，可以发送请求
const httpInstance=axios.create({
  baseURL:'http://pcapi-xiaotuxian-front-devtest.itheima.net',
  timeout:50000
})


//拦截器

// axios请求拦截器
httpInstance.interceptors.request.use(config => {
  //从Pinia获取数据
  const userStore=useUserStore()
  
 const token=userStore.userInfo.token
  if(token){
    config.headers.Authorization=`Bearer ${token}`
  }
 return  config
}, e => Promise.reject(e))

// axios响应式拦截器
httpInstance.interceptors.response.use(res => res.data, e => {

  //统一错误提示
  ElMessage({type:'error',message:e.response.data.message})

  //token失效了
  if(e.status===401){
    const userStore=useUserStore()
    //清除对应的用户信息
    userStore.clearUserInfo()

    //跳转登录页
    router.push('/login')
  }
  
  return Promise.reject(e)
})

export default httpInstance