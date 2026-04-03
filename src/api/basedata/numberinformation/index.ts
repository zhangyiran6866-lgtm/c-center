import request from '@/config/axios'

// 账号信息维护 VO
export interface NumberInformationVO {
  accountNumber: string // 账号
  platformType: string // 归属平台(抖音,快手,视频号)
  userName: string // 用户名
  personChargeId: number // 负责人id
  bindPhone: string // 绑定手机号
  registrationDate: Date // 注册时间
  status: string // 状态
}

// 账号信息维护 API
export const NumberInformationApi = {
  // 查询账号信息维护分页
  getNumberInformationPage: async (params: any) => {
    return await request.get({ url: `/basedata/number-information/page`, params })
  },

  
  // 查询账号信息维护不分页
  getNumberInformationList: async () => {
    return await request.get({ url: `/basedata/number-information/list` })
  },

  // 查询账号信息维护详情
  getNumberInformation: async (id: number) => {
    return await request.get({ url: `/basedata/number-information/get?id=` + id })
  },

  // 新增账号信息维护
  createNumberInformation: async (data: NumberInformationVO) => {
    return await request.post({ url: `/basedata/number-information/create`, data })
  },

  // 修改账号信息维护
  updateNumberInformation: async (data: NumberInformationVO) => {
    return await request.put({ url: `/basedata/number-information/update`, data })
  },

  // 删除账号信息维护
  deleteNumberInformation: async (id: number) => {
    return await request.delete({ url: `/basedata/number-information/delete?id=` + id })
  },

  // 导出账号信息维护 Excel
  exportNumberInformation: async (params) => {
    return await request.download({ url: `/basedata/number-information/export-excel`, params })
  },
}
