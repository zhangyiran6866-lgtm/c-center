import request from '@/config/axios'

// 用户授信记录 VO
export interface UserCreditVO {
  id: number // 编码自增
  memberId: number // 用户ID
  userId: number // 负责人ID
  creditLimit: number // 信用额度
  creditBalance: number // 余额
  beginTime: Date // 开始日期
  endTime: Date // 结束日期
  creditUse: number // 使用额度
  status: string // 状态（s0:初始 s1:审核通过s2:驳回 s9:终止）
  processId: string // 审批流ID
  newLimit:number//调整额度
}

// 用户授信记录 API
export const UserCreditApi = {
  // 查询用户授信记录分页
  getUserCreditPage: async (params: any) => {
    return await request.get({ url: `/pay/user-credit/page`, params })
  },

  // 查询用户授信记录详情
  getUserCredit: async (id: number) => {
    return await request.get({ url: `/pay/user-credit/get?id=` + id })
  },

  // 新增用户授信记录
  createUserCredit: async (data: UserCreditVO) => {
    return await request.post({ url: `/pay/user-credit/create`, data })
  },

  // 修改用户授信记录
  updateUserCredit: async (data: UserCreditVO) => {
    return await request.put({ url: `/pay/user-credit/update`, data })
  },

  // 删除用户授信记录
  deleteUserCredit: async (id: number) => {
    return await request.delete({ url: `/pay/user-credit/delete?id=` + id })
  },

  // 导出用户授信记录 Excel
  exportUserCredit: async (params) => {
    return await request.download({ url: `/pay/user-credit/export-excel`, params })
  },
  // 审核
  checkUserCredit: async (data: UserCreditVO) => {
    return await request.put({ url: `/pay/user-credit/updateUserCreditStatus`, data })
  },
  // 审批
  checkUserApprove: async (data: UserCreditVO) => {
    return await request.put({ url: `/pay/user-credit/updateUserCreditQW`, data })
  },
  //获取日志
  getUserApproveLog: async (params) => {
    return await request.get({ url: `/pay/user-credit-logs/page`, params })
  }
}
