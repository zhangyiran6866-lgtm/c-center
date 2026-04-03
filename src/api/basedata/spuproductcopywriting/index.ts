import request from '@/config/axios'

// 商品文案管理 VO
export interface SpuProductCopywritingVO {
  id: number // 主键id
  spuId: number // 商品id
  spuTitle: string // 商品文案
  spuDetail: string // 商品详情
  spuIntroduction: string // 商品简介
  auditStatus: string // 审核状态
  auditRemark: string // 审核意见
}

// 商品文案管理 API
export const SpuProductCopywritingApi = {
  // 查询商品文案管理分页
  getSpuProductCopywritingPage: async (params: any) => {
    return await request.get({ url: `/basedata/spu-product-copywriting/page`, params })
  },

  // 查询商品文案管理详情
  getSpuProductCopywriting: async (id: number) => {
    return await request.get({ url: `/basedata/spu-product-copywriting/get?id=` + id })
  },

    // 审核
    auditButton:async (data:any) =>{
      return await request.post({ url:`/basedata/spu-product-copywriting/audit`,data})
    },
  
    // 查询是否可以上线
    isOnline: async (id:number) => {
      return await request.get({ url: `/basedata/spu-product-copywriting/getOnline?id=` + id})
    },
  

  // 新增商品文案管理
  createSpuProductCopywriting: async (data: SpuProductCopywritingVO) => {
    return await request.post({ url: `/basedata/spu-product-copywriting/create`, data })
  },

  // 修改商品文案管理
  updateSpuProductCopywriting: async (data: SpuProductCopywritingVO) => {
    return await request.put({ url: `/basedata/spu-product-copywriting/update`, data })
  },

  // 删除商品文案管理
  deleteSpuProductCopywriting: async (id: number) => {
    return await request.delete({ url: `/basedata/spu-product-copywriting/delete?id=` + id })
  },

  // 导出商品文案管理 Excel
  exportSpuProductCopywriting: async (params) => {
    return await request.download({ url: `/basedata/spu-product-copywriting/export-excel`, params })
  },
}
