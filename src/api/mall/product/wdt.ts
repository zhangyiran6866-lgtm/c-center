import request from '@/config/axios'

// 旺店通商品详情 VO
export interface WdtVO {
  id: number // 自增
  goodsId: number // 货品ID
  goodsNo: string // 货品编号
  goodsName: string // 货品名称
  shortName: string // 简称
  alias: string // 货品别名
  goodsType: number // 货品类别
  remark: string // 备注
  specCreated: Date // 创建时间
  specModified: Date // 最后修改时间
  imgUrl: string // 图片
  specId: string // 规格ID
  specNo: string // 商家编码
  specCode: string // 规格码
  barcode: string // 主条码
  prop1: string // 联合编码
}

// 旺店通商品详情 API
export const WdtApi = {
  // 查询旺店通商品详情分页
  getWdtPage: async (params: any) => {
    return await request.get({ url: `/product/wdt/page`, params })
  },

  // 查询旺店通商品详情详情
  getWdt: async (id: number) => {
    return await request.get({ url: `/product/wdt/get?id=` + id })
  },

  // 新增旺店通商品详情
  createWdt: async (data: WdtVO) => {
    return await request.post({ url: `/product/wdt/create`, data })
  },

  // 修改旺店通商品详情
  updateWdt: async (data: WdtVO) => {
    return await request.put({ url: `/product/wdt/update`, data })
  },

  // 删除旺店通商品详情
  deleteWdt: async (id: number) => {
    return await request.delete({ url: `/product/wdt/delete?id=` + id })
  },

  // 导出旺店通商品详情 Excel
  exportWdt: async (params) => {
    return await request.download({ url: `/product/wdt/export-excel`, params })
  }
}