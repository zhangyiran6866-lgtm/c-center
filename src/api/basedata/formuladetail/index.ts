import request from '@/config/axios'

// 商品配方明细 VO
export interface FormulaDetailVO {
  id: number // 编码自增
  name: string // 配料名称
  type: string // 类型
  unitId: number // 单位
  quantity: string // 用量
  recipeVersion: string // 版本
  allergenInfo: string // 过敏源
  remark: string // 备注
  supplierId: number // 供应商
  status: string // 状态
}

// 商品配方明细 API
export const FormulaDetailApi = {
  // 查询商品配方明细分页
  getFormulaDetailPage: async (params: any) => {
    return await request.get({ url: `/basedata/formula-detail/page`, params })
  },

  // 查询商品配方明细详情
  getFormulaDetail: async (id: number) => {
    return await request.get({ url: `/basedata/formula-detail/get?id=` + id })
  },

  // 新增商品配方明细
  createFormulaDetail: async (data: FormulaDetailVO) => {
    return await request.post({ url: `/basedata/formula-detail/create`, data })
  },

  // 修改商品配方明细
  updateFormulaDetail: async (data: FormulaDetailVO) => {
    return await request.put({ url: `/basedata/formula-detail/update`, data })
  },

  // 删除商品配方明细
  deleteFormulaDetail: async (id: number) => {
    return await request.delete({ url: `/basedata/formula-detail/delete?id=` + id })
  },

  // 导出商品配方明细 Excel
  exportFormulaDetail: async (params) => {
    return await request.download({ url: `/basedata/formula-detail/export-excel`, params })
  },
}