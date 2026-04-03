import request from '@/config/axios'

// 表单数据填报 VO
export interface FormDataVO {
  id: number // 编码 自增
  formName: string // 表单名称
  formId: number // 表单ID
  formValue: string // 表单数据
  userId: number // 填报人
  category: string // 类别
}

// 表单数据填报 API
export const FormDataApi = {
  // 查询表单数据填报分页
  getFormDataPage: async (params: any) => {
    return await request.get({ url: `/system/form-data/page`, params })
  },

  // 查询表单数据填报详情
  getFormData: async (id: number) => {
    return await request.get({ url: `/system/form-data/get?id=` + id })
  },

  // 新增表单数据填报
  createFormData: async (data: FormDataVO) => {
    return await request.post({ url: `/system/form-data/create`, data })
  },

  // 修改表单数据填报
  updateFormData: async (data: FormDataVO) => {
    return await request.put({ url: `/system/form-data/update`, data })
  },

  // 删除表单数据填报
  deleteFormData: async (id: number) => {
    return await request.delete({ url: `/system/form-data/delete?id=` + id })
  },

  // 导出表单数据填报 Excel
  exportFormData: async (params) => {
    return await request.download({ url: `/system/form-data/export-excel`, params })
  }
}