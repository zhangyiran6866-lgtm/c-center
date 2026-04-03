import request from '@/config/axios'

// 预订单 VO
export interface AdvanceOrderVO {
  id?: number // 自增
  spuId: number // spu编号
  skuId: number // sku编号
  count: number // 数量
  status: number // 状态
}

// 预订单 API
export const AdvanceOrderApi = {
  // 查询预订单分页
  getAdvanceOrderPage: async (data: any) => {
    return await request.post({ url: `/trade/advance-order/page`, data })
  },

  // 查询预订单详情
  getAdvanceOrder: async (data: any) => {
    return await request.post({ url: `/trade/advance-order/get`, data })
  },

  // 新增预订单
  createAdvanceOrder: async (data: AdvanceOrderVO) => {
    return await request.post({ url: `/trade/advance-order/create`, data })
  },

  // 修改预订单
  updateAdvanceOrder: async (data: AdvanceOrderVO) => {
    return await request.put({ url: `/trade/advance-order/update`, data })
  },

  // 删除预订单
  deleteAdvanceOrder: async (id: number) => {
    return await request.delete({ url: `/trade/advance-order/delete?id=` + id })
  },

  // 导出预订单 Excel
  exportAdvanceOrder: async (params) => {
    return await request.download({ url: `/trade/advance-order/export-excel`, params })
  },

  // 查询预订单分页以及订单下的货物
  getAdvanceOrderPageConver: async (data: any) => {
    return await request.post({ url: `/trade/advance-order/page-convert`, data })
  },
  // 取消预订单
  cancelAdvanceOrder: async (data: AdvanceOrderVO) => {
    return await request.put({ url: `/trade/advance-order/updateConfirm`, data })
  }
}
