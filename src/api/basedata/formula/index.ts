import request from '@/config/axios'

// 商品配方 VO
export interface FormulaVO {
  id: number // 编码 自增
  recipeVersion: string // 版本
  totalWeight: string // 总重量
  processMethos: string // 制作工艺
  applicableProduce: string // 适用产品
  cost: number // 成本
  allergenInfo: string // 过敏源
  shelfLife: string // 保质期
  nutritionalInfo: string // 营养成分
  versionNo: number // 版本数
  remark: string // 备注
  processTime: string // 制作时间
  name: string // 配方名称
  auditStatus: number| string //审核状态
}

// 商品配方 API
export const FormulaApi = {
  // 查询商品配方分页
  getFormulaPage: async () => {
    return await request.get({ url: `/basedata/formula/page` })
  },

  // 查询配方版本明细
  getFormulaVersion: async (id: any) => {
    return await request.get({ url: `/basedata/formula/getFormulaDetail`,params:{id:id}})
  },

  // 查询复合调味料列表
  getCompoundList: async (id: any) => {
    return await request.get({ url: `/basedata/formula-compound-detail/getFormulaCompoundDetailList?formulaId=${id}`})
  },

  // 查询复合调味料详细
  getCompound: async (id: any) => {
    return await request.get({ url: `/basedata/formula-compound-detail/get?id=${id}`})
  },

  // 新增复合调味料信息
  addCompound: async (data: any) => {
    return await request.post({ url: `/basedata/formula-compound-detail/create`,data})
  },

  // 更新复合调味料信息
  updateCompound: async (data: any) => {
    return await request.put({ url: `/basedata/formula-compound-detail/update`,data})
  },

  // 删除复合调味料明细
  deleteCompound: async (id: number) => {
    return await request.delete({ url: `/basedata/formula-compound-detail/delete?id=` + id })
  },

  // 查询商品配方详情
  getFormula: async (id: number) => {
    return await request.get({ url: `/basedata/formula/get?id=` + id })
  },

   // 查询商品配方日志
   getFormulaLog: async (id: number) => {
    return await request.get({ url: `/basedata/formula/getUpgradeList`,params:{id:id}})
  },

  // 新增商品配方
  createFormula: async (data: any) => {
    return await request.post({ url: `/basedata/formula/create`, data })
  },

  // 修改商品配方
  updateFormula: async (data: any) => {
    return await request.put({ url: `/basedata/formula/update`, data })
  },

  //升级商品配方
  upGradeFormula:async (data:any) => {
    return await request.post({ url:`/basedata/formula/upgrade`,data})
  },

  // 删除商品配方
  deleteFormula: async (id: number) => {
    return await request.delete({ url: `/basedata/formula/delete?id=` + id })
  },

   // 商品配方审核
   auditButton: async (data:any) => {
    return await request.post({ url: `/basedata/formula/audit`,data})
  },

   // 查询是否可以上线
   isOnline: async (id:number) => {
    return await request.get({ url: `/basedata/formula/getOnline?id=` + id})
  },

  // 导出商品配方 Excel
  exportFormula: async (params) => {
    return await request.download({ url: `/basedata/formula/export-excel`, params })
  },
}
