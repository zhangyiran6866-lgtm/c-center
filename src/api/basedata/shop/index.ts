import request from '@/config/axios'

// 店铺信息 VO
export interface ShopVO {
  id: number // 编码 自增
  shopname: string // 店铺名称
  address: string // 地址
  phone: string // 负责人电话
  person: string // 负责人
  status: string // 状态
  platformId: number // 所属平台
}

// 店铺信息 API
export const ShopApi = {
  // 查询店铺信息分页
  getShopPage: async (params: any) => {
    return await request.get({ url: `/basedata/shop/page`, params })
  },
  // 根据平台ID获取店铺不分页
  getPlatFormShopPage: async (platformId: number) => {
    return await request.get({ url: `/basedata/shop/getPlatFormAllShop?platformId=` + platformId })
  },

  
  // 查询店铺信息分页
  getShopList: async () => {
    return await request.get({ url: `/basedata/shop/list`})
  },

  // 查询店铺信息详情
  getShop: async (id: number) => {
    return await request.get({ url: `/basedata/shop/get?id=` + id })
  },

  // 新增店铺信息
  createShop: async (data: ShopVO) => {
    return await request.post({ url: `/basedata/shop/create`, data })
  },

  // 修改店铺信息
  updateShop: async (data: ShopVO) => {
    return await request.put({ url: `/basedata/shop/update`, data })
  },

  // 修改店铺状态信息
  updateShopStatus: async (data) => {
    return await request.put({ url: `/basedata/shop/update-status`, data })
  },

  // 删除店铺信息
  deleteShop: async (id: number) => {
    return await request.delete({ url: `/basedata/shop/delete?id=` + id })
  },

  // 导出店铺信息 Excel
  exportShop: async (params) => {
    return await request.download({ url: `/basedata/shop/export-excel`, params })
  },
}
