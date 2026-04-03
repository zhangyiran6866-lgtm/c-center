import request from '@/config/axios'

// 商品规格属性值 VO
export interface PropertyValueVO {
  id: number // 编号
  propertyId: number // 属性项的编号
  name: string // 名称
  status: number // 状态
  remark: string // 备注
}

// 商品规格属性值 API
export const PropertyValueApi = {
  // 查询商品规格属性值分页
  getPropertyValuePage: async (params: any) => {
    return await request.get({ url: `/basedata/property-value/page`, params })
  },

  // 查询商品规格属性值详情
  getPropertyValue: async (id: number) => {
    return await request.get({ url: `/basedata/property-value/get?id=` + id })
  },

  // 新增商品规格属性值
  createPropertyValue: async (data: PropertyValueVO) => {
    return await request.post({ url: `/basedata/property-value/create`, data })
  },

  // 修改商品规格属性值
  updatePropertyValue: async (data: PropertyValueVO) => {
    return await request.put({ url: `/basedata/property-value/update`, data })
  },

  // 删除商品规格属性值
  deletePropertyValue: async (id: number) => {
    return await request.delete({ url: `/basedata/property-value/delete?id=` + id })
  },

  // 导出商品规格属性值 Excel
  exportPropertyValue: async (params) => {
    return await request.download({ url: `/basedata/property-value/export-excel`, params })
  },
}