import request from '@/config/axios'

// 售后体系 VO
export interface AfterSaleSystemVO {
  id: number // 主键id
  afterPointsOne: string // 售后要点1
  afterPointsTwo: string // 售后要点2
  afterPointsThree: string // 售后要点3
  mechanismOne: string // 处理机制1
  mechanismTwo: string // 处理机制2
  mechanismThree: string // 处理机制3
  auditStatus: string // 审核状态
  auditRemark: string // 审核意见
}

// 售后体系 API
export const AfterSaleSystemApi = {
  // 查询售后体系分页
  getAfterSaleSystemPage: async (params: any) => {
    return await request.get({ url: `/basedata/after-sale-system/page`, params })
  },

  // 查询售后体系详情
  getAfterSaleSystem: async (id: number) => {
    return await request.get({ url: `/basedata/after-sale-system/get?id=` + id })
  },

  // 新增售后体系
  createAfterSaleSystem: async (data: AfterSaleSystemVO) => {
    return await request.post({ url: `/basedata/after-sale-system/create`, data })
  },

  // 修改售后体系
  updateAfterSaleSystem: async (data: AfterSaleSystemVO) => {
    return await request.put({ url: `/basedata/after-sale-system/update`, data })
  },

  // 删除售后体系
  deleteAfterSaleSystem: async (id: number) => {
    return await request.delete({ url: `/basedata/after-sale-system/delete?id=` + id })
  },

  // 导出售后体系 Excel
  exportAfterSaleSystem: async (params) => {
    return await request.download({ url: `/basedata/after-sale-system/export-excel`, params })
  },
}