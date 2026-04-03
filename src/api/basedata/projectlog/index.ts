import request from '@/config/axios'

// 操作记录 VO
export interface ProjectlogVO {
  id: number // 编码 自增
  module: string // 模块
  action: string // 动作:edit.add,del,upload
  field: string // 字段
  productId: number // 关联产品id
  projectId: number // 关联项目id
  taskId: number // 关联任务id
  documentId: number // 关联文档id
  adminId: number // 操作人
  oldContent: string // 修改前的内容
  newContent: string // 修改后的内容
  remark: string // 补充备注
}

// 操作记录 API
export const ProjectlogApi = {
  // 查询操作记录分页
  getProjectlogPage: async (params: any) => {
    return await request.get({ url: `/basedata/projectlog/page`, params })
  },

  // 查询操作记录详情
  getProjectlog: async (id: number) => {
    return await request.get({ url: `/basedata/projectlog/get?id=` + id })
  },

  // 新增操作记录
  createProjectlog: async (data: ProjectlogVO) => {
    return await request.post({ url: `/basedata/projectlog/create`, data })
  },

  // 修改操作记录
  updateProjectlog: async (data: ProjectlogVO) => {
    return await request.put({ url: `/basedata/projectlog/update`, data })
  },

  // 删除操作记录
  deleteProjectlog: async (id: number) => {
    return await request.delete({ url: `/basedata/projectlog/delete?id=` + id })
  },

  // 导出操作记录 Excel
  exportProjectlog: async (params) => {
    return await request.download({ url: `/basedata/projectlog/export-excel`, params })
  },
}