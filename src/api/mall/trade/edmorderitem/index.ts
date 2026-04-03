import request from '@/config/axios'

// 交易代发订单明细 VO
export interface EdmOrderItemVO {
  id: number // 订单项编号
  userId: number // 用户编号
  orderId: number // 订单编号
  cartId: number // 购物车项编号
  spuId: number // 商品 SPU 编号
  spuName: string // 商品 SPU 名称
  skuId: number // 商品 SKU 编号
  properties: string // 商品属性数组，JSON 格式
  picUrl: string // 商品图片
  count: number // 购买数量
  commentStatus: boolean // 是否评价
  price: number // 商品原价（单），单位：分
  discountPrice: number // 商品级优惠（总），单位：分
  deliveryPrice: number // 运费金额，单位：分
  adjustPrice: number // 订单调价（总），单位：分
  payPrice: number // 子订单实付金额（总），不算主订单分摊金额，单位：分
  couponPrice: number // 优惠劵减免金额，单位：分
  pointPrice: number // 积分抵扣的金额
  usePoint: number // 使用的积分
  givePoint: number // 赠送的积分
  vipPrice: number // VIP 减免金额，单位：分
  afterSaleId: number // 售后订单编号
  afterSaleStatus: number // 售后状态
  phsign: string // 配货标记
  addressId: number // 收件地址编号
  receiverName: string // 收件人名称
  receiverMobile: string // 收件人手机号
  receiverDetailAddress: string // 收件人详细地址
}

// 交易代发订单明细 API
export const EdmOrderItemApi = {
  // 查询交易代发订单明细分页
  getEdmOrderItemPage: async (data: any) => {
    return await request.post({ url: `/trade/edm-order/page`, data })
  },

  // 查询交易代发订单明细详情
  getEdmOrderItem: async (id: number) => {
    return await request.get({ url: `/trade/edm-order/get?id=` + id })
  },

  // 新增交易代发订单明细
  createEdmOrderItem: async (data: EdmOrderItemVO) => {
    return await request.post({ url: `/trade/edm-order/create`, data })
  },

  // 修改交易代发订单明细
  updateEdmOrderItem: async (data: EdmOrderItemVO) => {
    return await request.put({ url: `/trade/edm-order/update`, data })
  },

  // 删除交易代发订单明细
  deleteEdmOrderItem: async (id: number) => {
    return await request.delete({ url: `/trade/edm-order/delete?id=` + id })
  },

  // 导出交易代发订单明细 Excel
  exportEdmOrderItem: async (params) => {
    return await request.download({ url: `/trade/edm-order/export-excel`, params })
  },

  //下载 Excel
  queryEdmOrderItem: async () => {
    return await request.download({ url: `/trade/edm-order/getImportTemplate` })
  },
  // 导入
  importEdmOrder: async () => {
    return await request.post({ url: `/trade/edm-order/import` })
  },
  // 查询代发详情商品列表
  getEdmOrderShopList: async () => {
    return await request.get({ url: `/product/spu/getSpuList` })
  },
  // 根据商品获取规格
  getEdmOrderSkuList: async (id: any) => {
    return await request.get({ url: `/product/spu/getSpuBySkuList?spuId=` + id })
  },
  // 一键代发
  sendEdmOrder: async (data) => {
    return await request.post({ url: `/trade/edm-order/oneClickDropShipping`, data })
  },
  // 一键代发样品订单
  sendSimpleOrder: async (data) => {
    return await request.post({ url: `/trade/edm-order/sampleOrderDropShipping`, data })
  },
  //获取到一键代发的数据
  getEdmOrderList: async (data) => {
    return await request.post({ url: `/trade/edm-order/getList`, data })
  },
  //导入文件
  importEdmOrderImport: async (data) => {
    return await request.upload({ url: `/trade/edm-order/import`, data })
  },
  //获取到一键删除的数据
  deleteEdmOrderList: async (data) => {
    return await request.post({ url: `/trade/edm-order/batchDelete`, data })
  }
}
