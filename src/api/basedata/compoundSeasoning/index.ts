import request from '@/config/axios'

// 商品复合调味料信息 VO
export interface CompoundSeasoningVO {
  id: number // 主键id
  name: string // 复合调味料名称
  netContent: string // 净含量
  storageConditions: string // 贮存条件
  usageMethod: string // 使用方法
  ingredientIds: string // 配料id集合
  status: number // 状态
}

// 商品复合调味料信息 API
export const CompoundSeasoningApi = {
  // 查询商品复合调味料信息分页
  getCompoundSeasoningPage: async (params: any) => {
    return await request.get({ url: `/basedata/compound-seasoning/page`, params })
  },

  // 查询商品复合调味料信息分页
  getCompoundSeasoningList: async () => {
    return await request.get({ url: `/basedata/compound-seasoning/list` })
  },

  // 查询商品复合调味料信息详情
  getCompoundSeasoning: async (id: number) => {
    return await request.get({ url: `/basedata/compound-seasoning/get?id=` + id })
  },

  // 新增商品复合调味料信息
  createCompoundSeasoning: async (data: CompoundSeasoningVO) => {
    return await request.post({ url: `/basedata/compound-seasoning/create`, data })
  },

  // 新增商品复合调味料信息
  auditButton: async (data: any) => {
    return await request.post({ url: `/basedata/compound-seasoning/audit`, data })
  },

  // 修改商品复合调味料信息
  updateCompoundSeasoning: async (data: CompoundSeasoningVO) => {
    return await request.put({ url: `/basedata/compound-seasoning/update`, data })
  },

  // 删除商品复合调味料信息
  deleteCompoundSeasoning: async (id: number) => {
    return await request.delete({ url: `/basedata/compound-seasoning/delete?id=` + id })
  },

  // 导出商品复合调味料信息 Excel
  exportCompoundSeasoning: async (params) => {
    return await request.download({ url: `/basedata/compound-seasoning/export-excel`, params })
  },
}
