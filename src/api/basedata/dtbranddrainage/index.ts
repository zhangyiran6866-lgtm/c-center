import request from '@/config/axios'

// 品牌部引流数据上报 VO
export interface DtBrandDrainageVO {
  id: number // 主键id
  day: Date // 日期
  memberId: number // 账号
  shortVideo: number // 短视频有效曝光
  drainageNumber: number // 引流直播次数
  natureFlow: number // 自然流
  shortNatureFlow: number // 带货短视频自然流
  commerceNatureFlow: number // 带货图文自然流成交
  commerceNatureTotal: number // 带货自然流总成交
  drainageTotal: number // 引流总和
  status: number // 状态
}

// 品牌部引流数据上报 API
export const DtBrandDrainageApi = {
  // 查询品牌部引流数据上报分页
  getDtBrandDrainagePage: async (params: any) => {
    return await request.get({ url: `/basedata/dt-brand-drainage/page`, params })
  },

  // 查询品牌部引流数据上报详情
  getDtBrandDrainage: async (id: number) => {
    return await request.get({ url: `/basedata/dt-brand-drainage/get?id=` + id })
  },

  // 新增品牌部引流数据上报
  createDtBrandDrainage: async (data: DtBrandDrainageVO) => {
    return await request.post({ url: `/basedata/dt-brand-drainage/create`, data })
  },

  // 修改品牌部引流数据上报
  updateDtBrandDrainage: async (data: DtBrandDrainageVO) => {
    return await request.put({ url: `/basedata/dt-brand-drainage/update`, data })
  },

  // 删除品牌部引流数据上报
  deleteDtBrandDrainage: async (id: number) => {
    return await request.delete({ url: `/basedata/dt-brand-drainage/delete?id=` + id })
  },

  // 导出品牌部引流数据上报 Excel
  exportDtBrandDrainage: async (params) => {
    return await request.download({ url: `/basedata/dt-brand-drainage/export-excel`, params })
  },
}