import request from '@/config/axios'

// 查询列表能用支付应用
export const getEnablePay = (params: any) => {
  return request.get({ url: '/pay/channel/get-enable-code-list', params })
}

// 生成二维码
export const generateCode = (params: any) => {
  return request.get({ url: '/pay/order/getPayQrCode', params })
}

// 查询用户
export const getOrderUserid = async (id: number) => {
  return await request.get({ url: '/pay/order/getTradeOrder?pay_order_id=' + id })
}
