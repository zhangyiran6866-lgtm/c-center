import request from '@/config/axios'

// 业务流程关联 VO
export interface BusinessProcessVO {
  id: number // 编码自增
  tabname: string // 表名英文名
  businessId: number // 业务表主键
  processInstanceId: string // 流程id
}

// 业务流程关联 API
export const BusinessProcessApi = {
  // 查询业务流程关联分页
  getBusinessProcessPage: async (params: any) => {
    return await request.get({ url: `/bpm/business-process/page`, params })
  },

  // 查询业务流程关联详情
  getBusinessProcess: async (id: number) => {
    return await request.get({ url: `/bpm/business-process/get?id=` + id })
  },

   // 查询业务流程关联详情
  getBusinessProcessDetail: async (instanceid: string) => {
    return await request.get({ url: `/bpm/business-process/getDetail?instanceid=` + instanceid })
  },

  // 新增业务流程关联
  createBusinessProcess: async (data: BusinessProcessVO) => {
    return await request.post({ url: `/bpm/business-process/create`, data })
  },

  // 修改业务流程关联
  updateBusinessProcess: async (data: BusinessProcessVO) => {
    return await request.put({ url: `/bpm/business-process/update`, data })
  },

  // 删除业务流程关联
  deleteBusinessProcess: async (id: number) => {
    return await request.delete({ url: `/bpm/business-process/delete?id=` + id })
  },

  // 导出业务流程关联 Excel
  exportBusinessProcess: async (params) => {
    return await request.download({ url: `/bpm/business-process/export-excel`, params })
  },
}