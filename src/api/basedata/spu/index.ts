import request from '@/config/axios'

// 商品spu VO
export interface SpuVO {
  id: number // 商品 SPU 编号，自增
  name: string // 商品名称
  keyword: string // 关键字
  introduction: string // 商品简介
  description: string // 商品详情
  categoryId: number // 商品分类编号
  brandId: number // 商品品牌编号
  picUrl: string // 商品封面图
  sliderPicUrls: string // 商品轮播图地址数组，以逗号分隔最多上传15张
  sort: number // 排序字段
  status: number // 商品状态: 1 上架（开启） 0 下架（禁用） -1 回收
  specType: boolean // 规格类型：0 单规格 1 多规格
  price: number // 商品价格，单位使用：分
  marketPrice: number // 市场价，单位使用：分
  costPrice: number // 成本价，单位： 分
  stock: number // 库存
  deliveryTypes: string // 配送方式数组
  deliveryTemplateId: number // 物流配置模板编号
  giveIntegral: number // 赠送积分
  subCommissionType: boolean // 分销类型
  salesCount: number // 商品销量
  virtualSalesCount: number // 虚拟销量
  browseCount: number // 商品点击量
}

// 商品spu API
export const SpuApi = {
  // 查询商品spu分页
  getSpuPage: async (params: any) => {
    return await request.get({ url: `/basedata/spu/page`, params })
  },
  
  // 查询商品spu分页
  getSpuList: async () => {
    return await request.get({ url: `/basedata/spu/list`})
  },

  // 查询商品spu详情
  getSpu: async (id: number) => {
    return await request.get({ url: `/basedata/spu/get?id=` + id })
  },

  // 新增商品spu
  createSpu: async (data: SpuVO) => {
    return await request.post({ url: `/basedata/spu/create`, data })
  },

  // 修改商品spu
  updateSpu: async (data: SpuVO) => {
    return await request.put({ url: `/basedata/spu/update`, data })
  },

  // 删除商品spu
  deleteSpu: async (id: number) => {
    return await request.delete({ url: `/basedata/spu/delete?id=` + id })
  },

  // 导出商品spu Excel
  exportSpu: async (params) => {
    return await request.download({ url: `/basedata/spu/export-excel`, params })
  },

  // 同步标准库商品
  getListNotAuthorityPage: async (data:any) => {
    return await request.post({ url: `/basedata/spu-product-information/page-list-not-authority`,data })
  }

}
