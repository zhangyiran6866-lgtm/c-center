import request from '@/config/axios'
// 创建物流发货
export const createOrderDelivery = async (data: any) => {
  return await request.post({ url: `/trade/logistics/createList`, data })
}

// 获得所有物流发货方式
export const getOrderDelivery = async (params) => {
  return await request.get({ url: `/trade/logistics/page`,params},)
}
// 获得单个物流发货方式
export const getOrderDeliverySingle = async (id) => {
  return await request.get({ url: `/trade/logistics/get?id=${id}`})
}
// 更新发货
export const updateOrderDelivery = async (data: any) => {
  return await request.put({ url: `/trade/logistics/update`, data })
}
