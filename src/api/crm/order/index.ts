import request from '@/config/axios'

export interface OrderVO {
  userId: number,
  couponId: number,
  remark: string,
  deliveryType: number,
  addressId: number,
  receiverName: string,
  receiverMobile: string,
  pointStatus: boolean,
  rewardIds: [],
  items:[]
}


// 代客下单
export const createBehalfOrder = async (data: OrderVO) => {
  return await request.post({ url: `/crm/order/behalf-order`, data })
}

// 获取订单分页
export const getOrderPage = async (data: any) => {
  return await request.post({ url: `/crm/order/page`, data })
}