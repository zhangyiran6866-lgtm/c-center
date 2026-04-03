import request from '@/config/axios'

// 物流成本控制 VO
export interface CostControlVO {
  id: number // 主键id
  spuId: number // 外包商品id
  materialCost: string // 物料成本
  logisticsCost: string // 物流成本
  auditStatus: string // 审批状态
  auditRemark: string // 审批意见
  status: number // 状态
  costName: string // 成本名称
}

// 物流成本控制 API
export const CostControlApi = {
  // 查询物流成本控制分页
  getCostControlPage: async (params: any) => {
    return await request.get({ url: `/basedata/cost-control/page`, params })
  },

  // 查询物流成本控制详情
  getCostControl: async (id: number) => {
    return await request.get({ url: `/basedata/cost-control/get?id=` + id })
  },

    
  // 审核
  auditButton:async (data:any) =>{
    return await request.post({ url:`/basedata/cost-control/audit`,data})
  },

  // 查询是否可以上线
  isOnline: async (id:number) => {
    return await request.get({ url: `/basedata/cost-control/getOnline?id=` + id})
  },

  // 新增物流成本控制
  createCostControl: async (data: CostControlVO) => {
    return await request.post({ url: `/basedata/cost-control/create`, data })
  },

  // 修改物流成本控制
  updateCostControl: async (data: CostControlVO) => {
    return await request.put({ url: `/basedata/cost-control/update`, data })
  },

  // 删除物流成本控制
  deleteCostControl: async (id: number) => {
    return await request.delete({ url: `/basedata/cost-control/delete?id=` + id })
  },

  // 导出物流成本控制 Excel
  exportCostControl: async (params) => {
    return await request.download({ url: `/basedata/cost-control/export-excel`, params })
  },
}
