import request from '@/config/axios'

// 合作快递 VO
export interface DeliveryExpressVO {
  id: number // 编号
  code: string // 快递公司编码
  name: string // 快递公司名称
  logo: string // 快递公司 logo
  sort: number // 排序
  status: number // 状态
}

// 合作快递 API
export const DeliveryExpressApi = {
  // 查询合作快递分页
  getDeliveryExpressPage: async (params: any) => {
    return await request.get({ url: `/basedata/delivery-express/page`, params })
  },

  // 查询合作快递列表
  getDeliveryExpressList: async () => {
    return await request.get({ url: `/basedata/delivery-express/list` })
  },

  // 查询合作快递详情
  getDeliveryExpress: async (id: number) => {
    return await request.get({ url: `/basedata/delivery-express/get?id=` + id })
  },

  // 新增合作快递
  createDeliveryExpress: async (data: DeliveryExpressVO) => {
    return await request.post({ url: `/basedata/delivery-express/create`, data })
  },

  // 修改合作快递
  updateDeliveryExpress: async (data: DeliveryExpressVO) => {
    return await request.put({ url: `/basedata/delivery-express/update`, data })
  },

  // 删除合作快递
  deleteDeliveryExpress: async (id: number) => {
    return await request.delete({ url: `/basedata/delivery-express/delete?id=` + id })
  },

  // 导出合作快递 Excel
  exportDeliveryExpress: async (params) => {
    return await request.download({ url: `/basedata/delivery-express/export-excel`, params })
  },
}
