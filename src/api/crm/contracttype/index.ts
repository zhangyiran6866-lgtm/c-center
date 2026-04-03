import request from '@/config/axios'

// CRM 合同类型 VO
export interface ContractTypeVO {
  id: number // 分类编号
  name: string // 类型名称
  status: boolean // 状态
}

// CRM 合同类型 API
export const ContractTypeApi = {
  // 查询CRM 合同类型分页
  getContractTypePage: async (params: any) => {
    return await request.get({ url: `/crm/contract-type/page`, params })
  },
  
  // 查询CRM 合同类型不分页
  getContractTypeList: async () => {
    return await request.get({ url: `/crm/contract-type/get-list` })
  },

  // 查询CRM 合同类型详情
  getContractType: async (id: number) => {
    return await request.get({ url: `/crm/contract-type/get?id=` + id })
  },

  // 新增CRM 合同类型
  createContractType: async (data: ContractTypeVO) => {
    return await request.post({ url: `/crm/contract-type/create`, data })
  },

  // 修改CRM 合同类型
  updateContractType: async (data: ContractTypeVO) => {
    return await request.put({ url: `/crm/contract-type/update`, data })
  },

  // 删除CRM 合同类型
  deleteContractType: async (id: number) => {
    return await request.delete({ url: `/crm/contract-type/delete?id=` + id })
  },

  // 导出CRM 合同类型 Excel
  exportContractType: async (params) => {
    return await request.download({ url: `/crm/contract-type/export-excel`, params })
  },
}
