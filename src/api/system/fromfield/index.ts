import request from '@/config/axios'

// 表单字段信息 VO
export interface FromFieldVO {
  id: number // 编码自增
  fieldId: string // 字段ID
  fieldName: string // 字段名称
  status: string // 是否启用
  type: string // 类别
  fieldType: string // 字段类型
}

// 表单字段信息 API
export const FromFieldApi = {
  // 查询表单字段信息分页
  getFromFieldPage: async (params: any) => {
    return await request.get({ url: `/system/from-field/page`, params })
  },

  // 查询表单字段信息详情
  getFromField: async (id: number) => {
    return await request.get({ url: `/system/from-field/get?id=` + id })
  },

  // 新增表单字段信息
  createFromField: async (data: FromFieldVO) => {
    return await request.post({ url: `/system/from-field/create`, data })
  },

  // 修改表单字段信息
  updateFromField: async (data: FromFieldVO) => {
    return await request.put({ url: `/system/from-field/update`, data })
  },

  // 删除表单字段信息
  deleteFromField: async (id: number) => {
    return await request.delete({ url: `/system/from-field/delete?id=` + id })
  },

  // 导出表单字段信息 Excel
  exportFromField: async (params) => {
    return await request.download({ url: `/system/from-field/export-excel`, params })
  }
}