import request from '@/config/axios'

// 业务字段信息 VO
export interface BusinessFieldVO {
  id: number // 主键 自增
  businessType: string // 业务类型
  fieldName: string // 字段名称
  fieldKey: string // 字段key
  fieldType: string // 数据类型
  businessCode: string // 业务类型代码
  isNull: string // 是否可为空0：否1：是
  description: string // 描述
  className: string // 关联java类目
  javaFieldName: string // java字段名
}

// 业务字段信息 API
export const BusinessFieldApi = {
  // 查询业务字段信息分页
  getBusinessFieldPage: async (params: any) => {
    return await request.get({ url: `/bpm/business-field/page`, params })
  },
  getBusinessFieldList: async (params: any) => {
    return await request.get({ url: `/bpm/business-field/list`, params })
  },

  getFieldListByBusinessCode: async(businessCode:any)=>{
    return await  request.get({url:`/bpm/business-field/getFieldListByBusinessCode?businessCode=`+businessCode})
  },

  // 查询业务字段信息详情
  getBusinessField: async (id: number) => {
    return await request.get({ url: `/bpm/business-field/get?id=` + id })
  },

  // 新增业务字段信息
  createBusinessField: async (data: BusinessFieldVO) => {
    return await request.post({ url: `/bpm/business-field/create`, data })
  },

  // 修改业务字段信息
  updateBusinessField: async (data: BusinessFieldVO) => {
    return await request.put({ url: `/bpm/business-field/update`, data })
  },

  // 删除业务字段信息
  deleteBusinessField: async (id: number) => {
    return await request.delete({ url: `/bpm/business-field/delete?id=` + id })
  },

  // 导出业务字段信息 Excel
  exportBusinessField: async (params) => {
    return await request.download({ url: `/bpm/business-field/export-excel`, params })
  }
}
