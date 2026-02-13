import request from "@/utils/http"

//生成一个订单
export const getCheckInfoAPI=()=>{
  return request({
    url:'/member/order/pre'
  })
}


//提交一个订单
export const submitCheckInfoAPI=(data)=>{
  return request({
    url:"/member/order",
    method:'post',
    data
  })
}


//获取订单的详情，在订单提交之后的
export const getOrderDetailAPI=(id)=>{
  return request({
    url: `/member/order/${id}`,
  })
}