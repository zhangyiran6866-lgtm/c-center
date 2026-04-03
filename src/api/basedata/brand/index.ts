import request from '@/config/axios'

// 商品品牌信息 VO
export interface BrandVO {
  id: number // 品牌编号
  name: string // 品牌名称
  picUrl: string // 品牌图片
  sort: number // 品牌排序
  description: string // 品牌描述
  status: number // 状态
}

// 商品品牌信息 API
export const BrandApi = {
  // 查询商品品牌信息分页
  getBrandPage: async (params: any) => {
    return await request.get({ url: `/basedata/brand/page`, params })
  },

  // 查询商品品牌信息不分页
  getBrandList: async () => {
    return await request.get({ url: `/basedata/brand/list` })
  },

  // 查询商品品牌信息详情
  getBrand: async (id: number) => {
    return await request.get({ url: `/basedata/brand/get?id=` + id })
  },

  // 新增商品品牌信息
  createBrand: async (data: BrandVO) => {
    return await request.post({ url: `/basedata/brand/create`, data })
  },

  // 修改商品品牌信息
  updateBrand: async (data: BrandVO) => {
    return await request.put({ url: `/basedata/brand/update`, data })
  },

  // 删除商品品牌信息
  deleteBrand: async (id: number) => {
    return await request.delete({ url: `/basedata/brand/delete?id=` + id })
  },

  // 导出商品品牌信息 Excel
  exportBrand: async (params) => {
    return await request.download({ url: `/basedata/brand/export-excel`, params })
  },
}
