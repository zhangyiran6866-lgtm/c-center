import request from '@/config/axios'

// 物流关系 VO
export interface LogisticsVO {
  no: string // 订单编号
  logisticsNo: string // 发货物流单号
  creator: string // 创建人
}

// 物流关系 API
export const LogisticsApi = {
  // 查询物流分页
  getLogisticsPage: async (data: any) => {
    return await request.post({ url: `/trade/order-logistics-info/page`, data })
  },
  // 获取单个物流信息
  getSingleLogic: async (id) => {
    return await request.get({
      url: '/trade/order-logistics-info/selectLogisticsDetail?logisticsNo=' + id
    })
  }
}
