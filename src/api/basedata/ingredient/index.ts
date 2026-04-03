import request from '@/config/axios'

// 商品配料 VO
export interface IngredientVO {
  id: number // 编码自增
  name: string // 配料名称
  category: string // 分类
  specification: string // 规格
  supplierId: number // 供应商
  placeOrigin: string // 产地
  batchNo: string // 批次号
  storageCondition: string // 存储条件
  standardUsage: string // 使用标准
  price: number // 价格
  qualityStandard: string // 质量标准
  safetyStandard: string // 安全标准
  allergenInfo: string // 过敏源
  remark: string // 备注
  status: string // 状态
}

// 商品配料 API
export const IngredientApi = {
  // 查询商品配料列表
  getIngredientList: async () => {
    return await request.get({ url: `/basedata/ingredient/list` })
  },

  // 查询商品配料分页
  getIngredientPage: async (params: any) => {
    return await request.get({ url: `/basedata/ingredient/page`, params })
  },

  // 查询商品配料详情
  getIngredient: async (id: number) => {
    return await request.get({ url: `/basedata/ingredient/get?id=` + id })
  },

  // 审核商品配料
  auditButton: async (data: any) => {
    return await request.post({ url: `/basedata/ingredient/audit`, data })
  },

  // 新增商品配料
  createIngredient: async (data: IngredientVO) => {
    return await request.post({ url: `/basedata/ingredient/create`, data })
  },

  // 修改商品配料
  updateIngredient: async (data: IngredientVO) => {
    return await request.put({ url: `/basedata/ingredient/update`, data })
  },

  // 删除商品配料
  deleteIngredient: async (id: number) => {
    return await request.delete({ url: `/basedata/ingredient/delete?id=` + id })
  },

  // 导出商品配料 Excel
  exportIngredient: async (params) => {
    return await request.download({ url: `/basedata/ingredient/export-excel`, params })
  },
  // 导入商品配料模版
  importIngredient:async (data)=>{
    return await request.upload({ url: `/basedata/ingredient/importIngredient`,data })
  },
  getImportIngredientTemplate:async ()=>{
    return await request.download({ url: `/basedata/ingredient/getImportIngredientTemplate` })
  }
}
