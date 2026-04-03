import request from '@/config/axios'

// 商品规格属性项 VO
export interface PropertyVO {
  id: number // 编号
  name: string // 名称
  status: number // 状态
  remark: string // 备注
}

// 商品规格属性项 API
export const PropertyApi = {
  // 查询商品规格属性项分页
  getPropertyPage: async (params: any) => {
    return await request.get({ url: `/basedata/property/page`, params })
  },

  // 查询商品规格属性项详情
  getProperty: async (id: number) => {
    return await request.get({ url: `/basedata/property/get?id=` + id })
  },

  // 新增商品规格属性项
  createProperty: async (data: PropertyVO) => {
    return await request.post({ url: `/basedata/property/create`, data })
  },

  // 修改商品规格属性项
  updateProperty: async (data: PropertyVO) => {
    return await request.put({ url: `/basedata/property/update`, data })
  },

  // 删除商品规格属性项
  deleteProperty: async (id: number) => {
    return await request.delete({ url: `/basedata/property/delete?id=` + id })
  },

  // 导出商品规格属性项 Excel
  exportProperty: async (params) => {
    return await request.download({ url: `/basedata/property/export-excel`, params })
  },
}