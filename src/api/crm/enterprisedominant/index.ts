import request from '@/config/axios'

// 企业主体 VO
export interface EnterpriseDominantVO {
  id: number // 自增，编号
  name: string // 企业名称
  areaId: number // 地区
  address: string // 详细地址
  taxNumber: string // 税号
  accountOpeningBank: string // 开户行
  bankAccount: string // 银行账号
  remake: string // 备注
  status: number // 状态  【0：禁用  1：启用】
  electronicSeal: number // 电子签章  【0：关闭  1：开启】
}

// 企业主体 API
export const EnterpriseDominantApi = {
  // 查询企业主体分页
  getEnterpriseDominantPage: async (params: any) => {
    return await request.get({ url: `/crm/enterprise-dominant/page`, params })
  },

  // 查询企业主体不分页
  getEnterpriseDominantList: async () => {
    return await request.get({ url: `/crm/enterprise-dominant/list` })
  },

  // 查询企业主体详情
  getEnterpriseDominant: async (id: number) => {
    return await request.get({ url: `/crm/enterprise-dominant/get?id=` + id })
  },

  // 新增企业主体
  createEnterpriseDominant: async (data: EnterpriseDominantVO) => {
    return await request.post({ url: `/crm/enterprise-dominant/create`, data })
  },

  // 修改企业主体
  updateEnterpriseDominant: async (data: EnterpriseDominantVO) => {
    return await request.put({ url: `/crm/enterprise-dominant/update`, data })
  },



  // 删除企业主体
  deleteEnterpriseDominant: async (id: number) => {
    return await request.delete({ url: `/crm/enterprise-dominant/delete?id=` + id })
  },

  // 导出企业主体 Excel
  exportEnterpriseDominant: async (params) => {
    return await request.download({ url: `/crm/enterprise-dominant/export-excel`, params })
  },

  // 审核
  checkEnterpriseDominant: async (data: any) => {
    return await request.put({ url: `/crm/enterprise-dominant/submit`,data })
  },

  
}
