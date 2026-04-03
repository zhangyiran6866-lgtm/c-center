import request from '@/config/axios'

export type FormVO = {
  id: number
  name: string
  conf: string
  fields: string[]
  status: number
  remark: string
  createTime: string
}

// 创建工作流的表单定义
export const createForm = async (data: FormVO) => {
  return await request.post({
    url: '/system/form/create',
    data: data
  })
}

// 更新工作流的表单定义
export const updateForm = async (data: FormVO) => {
  return await request.put({
    url: '/system/form/update',
    data: data
  })
}

// 删除工作流的表单定义
export const deleteForm = async (id: number) => {
  return await request.delete({
    url: '/system/form/delete?id=' + id
  })
}

// 获得工作流的表单定义
export const getForm = async (id: number) => {
  return await request.get({
    url: '/system/form/get?id=' + id
  })
}

// 获得工作流的表单定义分页
export const getFormPage = async (params) => {
  return await request.get({
    url: '/system/form/page',
    params
  })
}

// 获得工作流的表单定义不分页
export const getFormList = async () => {
  return await request.get({
    url: '/system/form/list',
  })
}

// 获得动态表单的精简列表
export const getFormSimpleList = async () => {
  return await request.get({
    url: '/system/form/simple-list'
  })
}
//拖拽表单的创建
export const systemCreate = async (data: FormVO) => {
  return await request.post({
    url: '/system/form/create',
    data: data
  })
}
export const submitFormData = async (data) => {
  return await request.post({ url: '/system/form-data/create', data: data })
}
export const getFormHisPage = async (params) => {
  return await request.get({
    url: '/system/form-data/page',
    params
  })
}
export const updateFormData = async (data) => {
  return await request.put({
    url: '/system/form-data/update',
    data
  })
}
export const deleteFormHis = async (id: number) => {
  return await request.delete({
    url: '/system/form-data/delete?id=' + id
  })
}
export const exportForm = async (params) => {
  return await request.download({
    url: '/system/form-data/fromDataExport',
    params
  })
}
