import request from '@/config/axios'

// 平台信息 VO
export interface PlatformVO {
  id: number // 平台ID
  name: string // 平台名称
  sort: number // 显示排序
  status: number // 状态，1:启用 0:禁用
  remark: string // 说明
}

// 平台信息 API
export const PlatformApi = {
  // 查询平台信息分页
  getPlatformPage: async (params: any) => {
    return await request.get({ url: `/wdt/platform/page`, params })
  },

  // 查询平台信息列表
  getPlatformList: async () => {
    return await request.get({ url: `/wdt/platform/list` })
  },

  // 查询平台信息详情
  getPlatform: async (id: number) => {
    return await request.get({ url: `/wdt/platform/get?id=` + id })
  },

  // 新增平台信息
  createPlatform: async (data: PlatformVO) => {
    return await request.post({ url: `/wdt/platform/create`, data })
  },

  // 修改平台信息
  updatePlatform: async (data: PlatformVO) => {
    return await request.put({ url: `/wdt/platform/update`, data })
  },

  // 删除平台信息
  deletePlatform: async (id: number) => {
    return await request.delete({ url: `/wdt/platform/delete?id=` + id })
  },

  // 导出平台信息 Excel
  exportPlatform: async (params) => {
    return await request.download({ url: `/wdt/platform/export-excel`, params })
  },
}
