import request from '@/config/axios'

// 经销商信息 VO
export interface DealerVO {
  id: number // 编码 自增
  name: string // 经销商名称
  person: string // 联系人
  contactNumber: string // 联系电话
  email: string // 电子邮件
  type: string // 经销商类型
  taxId: string // 税号
  creditRating: string // 信用等级
  establishedDate: Date // 成立时间
  contactAddress: string // 联系地址
  warehouseAddress: string // 仓库地址
  startDate: Date // 合作开始日期
  endDate: Date // 合作结束日期
  status: string // 状态
  remarks: string // 备注
}

// 经销商信息 API
export const DealerApi = {
  // 查询经销商信息分页
  getDealerPage: async (params: any) => {
    return await request.get({ url: `/crm/dealer/page`, params })
  },

  // 查询经销商信息详情
  getDealer: async (id: number) => {
    return await request.get({ url: `/crm/dealer/get?id=` + id })
  },

  // 新增经销商信息
  createDealer: async (data: DealerVO) => {
    return await request.post({ url: `/crm/dealer/create`, data })
  },

  // 修改经销商信息
  updateDealer: async (data: DealerVO) => {
    return await request.put({ url: `/crm/dealer/update`, data })
  },

  // 删除经销商信息
  deleteDealer: async (id: number) => {
    return await request.delete({ url: `/crm/dealer/delete?id=` + id })
  },

  // 导出经销商信息 Excel
  exportDealer: async (params) => {
    return await request.download({ url: `/crm/dealer/export-excel`, params })
  }
}
