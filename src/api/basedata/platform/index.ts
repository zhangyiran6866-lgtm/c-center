import request from '@/config/axios'

// 平台信息 VO
export interface PlatformVO {
  id: number // 编码 自增
  name: string // 平台名称
  status: string // 状态
  type: string // 类型
  person: string // 负责人
  phone: string // 电话
  wx: string // 微信
  address: string // 地址
}

// 平台信息 API
export const PlatformApi = {
  // 查询平台信息分页
  getPlatformPage: async (params: any) => {
    return await request.get({ url: `/basedata/platform/page`, params })
  },

  // 查询平台信息列表
  getPlatformList:async ()=>{
    return await request.get({url:'/basedata/platform/list'})
  },

  // 查询平台信息详情
  getPlatform: async (id: number) => {
    return await request.get({ url: `/basedata/platform/get?id=` + id })
  },

  // 新增平台信息
  createPlatform: async (data: PlatformVO) => {
    return await request.post({ url: `/basedata/platform/create`, data })
  },

  // 修改平台信息
  updatePlatform: async (data: PlatformVO) => {
    return await request.put({ url: `/basedata/platform/update`, data })
  },

  // 删除平台信息
  deletePlatform: async (id: number) => {
    return await request.delete({ url: `/basedata/platform/delete?id=` + id })
  },

  // 导出平台信息 Excel
  exportPlatform: async (params) => {
    return await request.download({ url: `/basedata/platform/export-excel`, params })
  },

    // 导出平台信息 Excel
    updatePlatformStatus: async (data) => {
      return await request.put({ url: `/basedata/platform/update-status`, data })
    },
}
