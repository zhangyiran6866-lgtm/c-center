import request from '@/config/axios'

// 链接关联 VO
export interface LinkInterfixVO {
  id: number // 编码 自增
  module: string // 模块
  topicId: number // 关联主题id
  desc: string // 说明
  url: string // 链接
  adminId: number // 创建人
}

// 链接关联 API
export const LinkInterfixApi = {
  // 查询链接关联分页
  getLinkInterfixPage: async (params: any) => {
    return await request.get({ url: `/basedata/link-interfix/page`, params })
  },

  // 查询链接关联详情
  getLinkInterfix: async (id: number) => {
    return await request.get({ url: `/basedata/link-interfix/get?id=` + id })
  },

  // 新增链接关联
  createLinkInterfix: async (data: any) => {
    return await request.post({ url: `/basedata/link-interfix/create`, data })
  },

  // 修改链接关联
  updateLinkInterfix: async (data: any) => {
    return await request.put({ url: `/basedata/link-interfix/update`, data })
  },

  // 删除链接关联
  deleteLinkInterfix: async (id: number) => {
    return await request.delete({ url: `/basedata/link-interfix/delete?id=` + id })
  },

  // 导出链接关联 Excel
  exportLinkInterfix: async (params) => {
    return await request.download({ url: `/basedata/link-interfix/export-excel`, params })
  },
  // 根据主题id和模块获取对应的链接
  getLinkInterfixList: async (data) => {
    return await request.post({ url: `/basedata/link-interfix/getList`, data })
  }
}
