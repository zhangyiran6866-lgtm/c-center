import request from '@/config/axios'

// 认证信息-客户 VO
export interface AuthenticationClientVO {
  id: number // 自增，编号
  customerId: number // 客户编号
  identityCard: string // 身份证号码
  identityCardFront: string // 身份证正面
  identityCardReverse: string // 身份证反面
  accountOpeningBank: string // 开户行（详细信息）
  bankAccount: string // 银行账号
  type: number // 客户类别 【0：个人  1：个体经营户】
  status: number // 状态 【0：保存   1：待审核   2：通过  3：驳回】
}

// 认证信息-客户 API
export const AuthenticationClientApi = {
  // 查询认证信息-客户分页
  getAuthenticationClientPage: async (params: any) => {
    return await request.get({ url: `/crm/authentication-client/page`, params })
  },

  // 查询认证信息-客户详情
  getAuthenticationClient: async (id: number) => {
    return await request.get({ url: `/crm/authentication-client/get?id=` + id })
  },

  // 新增认证信息-客户
  createAuthenticationClient: async (data: AuthenticationClientVO) => {
    return await request.post({ url: `/crm/authentication-client/create`, data })
  },

  // 修改认证信息-客户
  updateAuthenticationClient: async (data: AuthenticationClientVO) => {
    return await request.put({ url: `/crm/authentication-client/update`, data })
  },

  // 删除认证信息-客户
  deleteAuthenticationClient: async (id: number) => {
    return await request.delete({ url: `/crm/authentication-client/delete?id=` + id })
  },

  // 导出认证信息-客户 Excel
  exportAuthenticationClient: async (params) => {
    return await request.download({ url: `/crm/authentication-client/export-excel`, params })
  },

  // 审核
  checkAuthenticationClient: async (data: any) => {
    return await request.put({ url: `/crm/authentication-client/submit`,data })
  },
}
