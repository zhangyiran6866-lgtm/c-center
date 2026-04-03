import request from '@/config/axios'

// 查询交易订单列表
export const getAfterOrderPage = async (params: any) => {
  return await request.get({ url: `/trade/after-order/page`, params })
}

// 删除售后单
export const deleteAfterOrder = async (data: any) => {
  return await request.post({ url: `/trade/after-order/delete`, data })
}

// 审核售后单
export const checkAfterOrder = async (data: any) => {
  return await request.post({ url: `/trade/after-order/checkAfterTrader`, data })
}
//编辑售后单
export const editAfterOrder = async (data: any) => {
  return await request.put({ url: `/trade/after-order/update`, data })
}
//获取可以同步旺店通的售后订单
export const getSyncManualWdtAfterTraderPage = async (params: any) => {
  return await request.get({ url: `/trade/after-order/getSyncManualWdtAfterTraderPage`, params })
}
//手动同步旺店通订单
export const syncManualWdtAfterTrader = async (data: any) => {
  return await request.post({ url: `/trade/after-order/syncManualWdtAfterTrader`, data })
}
