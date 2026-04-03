import request from '@/config/axios'

// 商品sku VO
export interface SkuVO {
  id: number // 主键
  spuId: number // spu编号
  properties: string // 属性数组，JSON 格式 [{propertId: , valueId: }, {propertId: , valueId: }]
  price: number // 商品价格，单位：分
  marketPrice: number // 市场价，单位：分
  costPrice: number // 成本价，单位： 分
  barCode: string // SKU 的条形码
  picUrl: string // 图片地址
  stock: number // 库存
  weight: number // 商品重量，单位：kg 千克
  volume: number // 商品体积，单位：m^3 平米
  firstBrokeragePrice: number // 一级分销的佣金，单位：分
  secondBrokeragePrice: number // 二级分销的佣金，单位：分
  salesCount: number // 商品销量
}

// 商品sku API
export const SkuApi = {
  // 查询商品sku分页
  getSkuPage: async (params: any) => {
    return await request.get({ url: `/basedata/sku/page`, params })
  },

  // 查询商品sku详情
  getSku: async (id: number) => {
    return await request.get({ url: `/basedata/sku/get?id=` + id })
  },

  // 新增商品sku
  createSku: async (data: SkuVO) => {
    return await request.post({ url: `/basedata/sku/create`, data })
  },

  // 修改商品sku
  updateSku: async (data: SkuVO) => {
    return await request.put({ url: `/basedata/sku/update`, data })
  },

  // 删除商品sku
  deleteSku: async (id: number) => {
    return await request.delete({ url: `/basedata/sku/delete?id=` + id })
  },

  // 导出商品sku Excel
  exportSku: async (params) => {
    return await request.download({ url: `/basedata/sku/export-excel`, params })
  },
}