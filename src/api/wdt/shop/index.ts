import request from '@/config/axios'

// 店铺信息 VO
export interface ShopVO {
  platformId: number // 平台ID
  subPlatformId: number // 子平台ID
  shopId: number // 店铺列表主键
  shopNo: string // 代表店铺所有属性的唯一编码，用于店铺区分，ERP内支持自定义（ERP店铺界面设置）
  shopName: string // ERP店铺界面的店铺名称
  accountId: string // 平台授权账号ID
  accountNick: string // 平台授权账号昵称
  province: number // ERP店铺设置中的省份ID
  city: number // ERP店铺设置中的城市ID
  district: number // ERP店铺设置中的区县ID
  provinceName: string // ERP店铺设置中的省份名称信息
  cityName: string // ERP店铺设置中的城市名称信息
  districtName: string // ERP店铺设置中的区县名称信息
  address: string // ERP店铺设置中的地址信息
  contact: string // ERP店铺设置中的联系人信息
  zip: string // ERP店铺设置中的邮编信息
  mobile: string // ERP店铺设置中的手机信息
  telno: string // ERP店铺设置中的电话信息
  remark: string // ERP店铺设置中的备注信息
}


// 店铺信息 API
export const ShopApi = {
  // 查询店铺信息分页
  getShopPage: async (params: any) => {
    return await request.get({ url: `/wdt/shop/page`, params })
  },

  // 查询店铺信息列表
  getShopList: async (params: any) => {
    return await request.get({ url: `/wdt/shop/list`,params })
  },

  // 查询店铺信息详情
  getShop: async (id: number) => {
    return await request.get({ url: `/wdt/shop/get?id=` + id })
  },

  // 新增店铺信息
  createShop: async (data: ShopVO) => {
    return await request.post({ url: `/wdt/shop/create`, data })
  },

  // 修改店铺信息
  updateShop: async (data: ShopVO) => {
    return await request.put({ url: `/wdt/shop/update`, data })
  },

  // 删除店铺信息
  deleteShop: async (id: number) => {
    return await request.delete({ url: `/wdt/shop/delete?id=` + id })
  },

  // 导出店铺信息 Excel
  exportShop: async (params) => {
    return await request.download({ url: `/wdt/shop/export-excel`, params })
  },
}
