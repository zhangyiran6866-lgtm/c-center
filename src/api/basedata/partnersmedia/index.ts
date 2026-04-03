import request from '@/config/axios'

// 合作媒体信息 VO
export interface PartnersMediaVO {
  id: number // 编码自增
  mediaName: string // 媒体名称
  type: string // 类型
  contactPerson: string // 联系人
  contactPhone: string // 联系电话
  email: string // Email
  address: string // 联系地址
  website: string // 网址
  partnershipType: string // 合作类型
  agressmentDate: Date // 协议日期
  detail: string // 合作详情
  duration: string // 合作期限
  status: string // 状态
}

// 合作媒体信息 API
export const PartnersMediaApi = {
  // 查询合作媒体信息分页
  getPartnersMediaPage: async (params: any) => {
    return await request.get({ url: `/basedata/partners-media/page`, params })
  },

  // 查询合作媒体信息详情
  getPartnersMedia: async (id: number) => {
    return await request.get({ url: `/basedata/partners-media/get?id=` + id })
  },

  // 新增合作媒体信息
  createPartnersMedia: async (data: PartnersMediaVO) => {
    return await request.post({ url: `/basedata/partners-media/create`, data })
  },

  // 修改合作媒体信息
  updatePartnersMedia: async (data: PartnersMediaVO) => {
    return await request.put({ url: `/basedata/partners-media/update`, data })
  },

  // 删除合作媒体信息
  deletePartnersMedia: async (id: number) => {
    return await request.delete({ url: `/basedata/partners-media/delete?id=` + id })
  },

  // 导出合作媒体信息 Excel
  exportPartnersMedia: async (params) => {
    return await request.download({ url: `/basedata/partners-media/export-excel`, params })
  },
}