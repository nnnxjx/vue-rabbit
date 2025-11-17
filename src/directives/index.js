//定义懒加载插件
import { useIntersectionObserver } from '@vueuse/core'
export const lazyPlugin={
  install(app){
    //懒加载指令逻辑
    app.directive('img-lazy',{
  mounted(el,binding){
    //el:指令绑定的元素 img元素
    //binding:binding.value 指令对应的表达式的值 图片url

    //设定一个观察者，观察到对象出视口或者进入视口都会调用回调函数

    //解构获取stop方法，可以停止观察者
   const {stop}=useIntersectionObserver(
      el,([{isIntersecting}]) => {
    if(isIntersecting){
      //进入视口
      el.src=binding.value
      //观察者停止，防止内存浪费
      stop()
    }
  })
  }
})
  }
}