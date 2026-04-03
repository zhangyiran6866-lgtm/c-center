import request from '@/config/axios'

// 商品价格信息 VO
export interface SpuProductPriceVO {
  id: number // 主键id
  spuId: number // 外包商品id
  marketPrice: number // 市场价格
  salePrice: number // 销售价格
  status: number // 状态
  auditStatus: string // 审核状态
  auditRemark: string // 审核意见
  spuPrice: number // 商品价格
}

// 商品价格信息 API
export const SpuProductPriceApi = {
  // 查询商品价格信息分页
  getSpuProductPricePage: async (params: any) => {
    return await request.get({ url: `/basedata/spu-product-price/page`, params })
  },

  // 审核
  auditButton:async (data:any) =>{
    return await request.post({ url:`/basedata/spu-product-price/audit`,data})
  },

  // 查询是否可以上线
  isOnline: async (id:number) => {
    return await request.get({ url: `/basedata/spu-product-price/getOnline?id=` + id})
  },

  // 查询商品价格信息详情
  getSpuProductPrice: async (id: number) => {
    return await request.get({ url: `/basedata/spu-product-price/get?id=` + id })
  },

  // 新增商品价格信息
  createSpuProductPrice: async (data: SpuProductPriceVO) => {
    return await request.post({ url: `/basedata/spu-product-price/create`, data })
  },

  // 修改商品价格信息
  updateSpuProductPrice: async (data: SpuProductPriceVO) => {
    return await request.put({ url: `/basedata/spu-product-price/update`, data })
  },

  // 删除商品价格信息
  deleteSpuProductPrice: async (id: number) => {
    return await request.delete({ url: `/basedata/spu-product-price/delete?id=` + id })
  },

  // 导出商品价格信息 Excel
  exportSpuProductPrice: async (params) => {
    return await request.download({ url: `/basedata/spu-product-price/export-excel`, params })
  },
}
