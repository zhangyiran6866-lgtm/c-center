import request from '@/config/axios'

// 附件关联 VO
export interface FileInterfixVO {
  id: number // 编码 自增
  module: string // 模块
  topicId: number // 关联主题id
  fileId: number // 相关联附件id
  adminId: number // 创建人
}

// 附件关联 API
export const FileInterfixApi = {
  // 查询附件关联分页
  getFileInterfixPage: async (params: any) => {
    return await request.get({ url: `/basedata/file-interfix/page`, params })
  },

  // 查询附件关联详情
  getFileInterfix: async (id: number) => {
    return await request.get({ url: `/basedata/file-interfix/get?id=` + id })
  },

  // 新增附件关联
  createFileInterfix: async (data) => {
    return await request.post({ url: `/basedata/file-interfix/create`, data })
  },

  // 修改附件关联
  updateFileInterfix: async (data: FileInterfixVO) => {
    return await request.put({ url: `/basedata/file-interfix/update`, data })
  },

  // 删除附件关联
  deleteFileInterfix: async (id: number) => {
    return await request.delete({ url: `/basedata/file-interfix/delete?id=` + id })
  },

  // 导出附件关联 Excel
  exportFileInterfix: async (params) => {
    return await request.download({ url: `/basedata/file-interfix/export-excel`, params })
  },
  // 根据id获取文件列表
  getFileInterfixList: async (data: any) => {
    return await request.post({ url: `basedata/file-interfix/getList`, data })
  }
}
