import request from '@/config/axios'

// CRM 合同内容 VO
export interface ContractContentVO {
  id: number // 自增
  title: string // 主题
  content: string // 内容
}

// CRM 合同内容 API
export const ContractContentApi = {
  // 查询CRM 合同内容分页
  getContractContentPage: async (params: any) => {
    return await request.get({ url: `/crm/contract-content/page`, params })
  },
  
  // 查询CRM 合同内容不分页
  getContractContentList: async () => {
    return await request.get({ url: `/crm/contract-content/get-list` })
  },

  // 查询CRM 合同内容详情
  getContractContent: async (id: number) => {
    return await request.get({ url: `/crm/contract-content/get?id=` + id })
  },

  // 新增CRM 合同内容
  createContractContent: async (data: ContractContentVO) => {
    return await request.post({ url: `/crm/contract-content/create`, data })
  },

  // 修改CRM 合同内容
  updateContractContent: async (data: ContractContentVO) => {
    return await request.put({ url: `/crm/contract-content/update`, data })
  },

  // 删除CRM 合同内容
  deleteContractContent: async (id: number) => {
    return await request.delete({ url: `/crm/contract-content/delete?id=` + id })
  },

  // 导出CRM 合同内容 Excel
  exportContractContent: async (params) => {
    return await request.download({ url: `/crm/contract-content/export-excel`, params })
  },
}
