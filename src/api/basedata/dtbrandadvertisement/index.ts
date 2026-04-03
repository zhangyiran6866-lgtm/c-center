import request from '@/config/axios'

// 品牌部素材广告费数据上报 VO
export interface DtBrandAdvertisementVO {
  id: number // 主键id
  day: Date // 日期
  memberId: number // 账号
  accountPay: number // 素材广告消耗
  payPrice: number // 付费金额
  directPrice: number // 素材直接支付
  status: string // 状态
}

// 品牌部素材广告费数据上报 API
export const DtBrandAdvertisementApi = {
  // 查询品牌部素材广告费数据上报分页
  getDtBrandAdvertisementPage: async (params: any) => {
    return await request.get({ url: `/basedata/dt-brand-advertisement/page`, params })
  },

  // 查询品牌部素材广告费数据上报详情
  getDtBrandAdvertisement: async (id: number) => {
    return await request.get({ url: `/basedata/dt-brand-advertisement/get?id=` + id })
  },

  // 新增品牌部素材广告费数据上报
  createDtBrandAdvertisement: async (data: DtBrandAdvertisementVO) => {
    return await request.post({ url: `/basedata/dt-brand-advertisement/create`, data })
  },

  // 修改品牌部素材广告费数据上报
  updateDtBrandAdvertisement: async (data: DtBrandAdvertisementVO) => {
    return await request.put({ url: `/basedata/dt-brand-advertisement/update`, data })
  },

  // 删除品牌部素材广告费数据上报
  deleteDtBrandAdvertisement: async (id: number) => {
    return await request.delete({ url: `/basedata/dt-brand-advertisement/delete?id=` + id })
  },

  // 导出品牌部素材广告费数据上报 Excel
  exportDtBrandAdvertisement: async (params) => {
    return await request.download({ url: `/basedata/dt-brand-advertisement/export-excel`, params })
  },
}