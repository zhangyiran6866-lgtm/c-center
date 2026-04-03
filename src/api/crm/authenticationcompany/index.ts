import request from '@/config/axios'

// 认证信息-公司 VO
export interface AuthenticationCompanyVO {
  id: number // 自增
  customerId: number // 客户编号
  name: string // 公司名称
  areaId: number // 区域
  address: string // 详细地址
  postcode: string // 邮编
  mailbox: string // 企业邮箱
  fax: string // 传真
  entrustedAgent: string // 委托代理人
  legalPerson: string // 法人
  accountOpeningBank: string // 开户行（详细信息）
  bankAccount: string // 银行账号
  taxNumber: string // 税号
  website: string // 公司官网
  conductBusiness: string // 经营业务
  businessLicense: string // 营业执照
  status: number // 状态 【0：保存  1：待审核  2：通过  3：驳回】
}

// 认证信息-公司 API
export const AuthenticationCompanyApi = {
  // 查询认证信息-公司分页
  getAuthenticationCompanyPage: async (params: any) => {
    return await request.get({ url: `/crm/authentication-company/page`, params })
  },

  // 查询认证信息-公司详情
  getAuthenticationCompany: async (id: number) => {
    return await request.get({ url: `/crm/authentication-company/get?id=` + id })
  },

  // 新增认证信息-公司
  createAuthenticationCompany: async (data: AuthenticationCompanyVO) => {
    return await request.post({ url: `/crm/authentication-company/create`, data })
  },

  // 修改认证信息-公司
  updateAuthenticationCompany: async (data: AuthenticationCompanyVO) => {
    return await request.put({ url: `/crm/authentication-company/update`, data })
  },

  // 删除认证信息-公司
  deleteAuthenticationCompany: async (id: number) => {
    return await request.delete({ url: `/crm/authentication-company/delete?id=` + id })
  },

  // 导出认证信息-公司 Excel
  exportAuthenticationCompany: async (params) => {
    return await request.download({ url: `/crm/authentication-company/export-excel`, params })
  },

  
  // 审核
  checkAuthenticationCompany: async (data: any) => {
    return await request.put({ url: `/crm/authentication-company/submit`, data })
  }

}
