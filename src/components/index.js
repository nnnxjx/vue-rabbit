//components中的组件进行全局化注册
//通过插件的方式
import XtxSku from '@/components/XtxSku/index.vue'
import imageView from './imageView/index.vue'

export const componentPlugin={
  install(app){
    //app.component('组件的名字',组件的配置对象)
    app.component('XtxSku',XtxSku)
    app.component('XtxImageView',imageView)
  }
}