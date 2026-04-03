import request from '@/config/axios'

// 业务审批映射 VO
export interface FieldMappingVO {
  id: number // 主键 自增
  wxTemplateId: number // 模板id
  businessCode: string // 业务编码
  isDisable: number // 是否为禁用状态 0 否 1是 默认为 0
}

// 业务审批映射 API
export const FieldMappingApi = {
  // 查询业务审批映射分页
  getFieldMappingPage: async (params: any) => {
    return await request.get({ url: `/bpm/field-mapping/page`, params })
  },

  // 查询业务审批映射详情
  getFieldMapping: async (id: number) => {
    return await request.get({ url: `/bpm/field-mapping/get?id=` + id })
  },

  // 新增业务审批映射
  createFieldMapping: async (data: FieldMappingVO) => {
    return await request.post({ url: `/bpm/field-mapping/create`, data })
  },

  // 修改业务审批映射
  updateFieldMapping: async (data: FieldMappingVO) => {
    return await request.put({ url: `/bpm/field-mapping/update`, data })
  },

  // 删除业务审批映射
  deleteFieldMapping: async (id: number) => {
    return await request.delete({ url: `/bpm/field-mapping/delete?id=` + id })
  },

  // 导出业务审批映射 Excel
  exportFieldMapping: async (params) => {
    return await request.download({ url: `/bpm/field-mapping/export-excel`, params })
  },
}
