import request from '@/config/axios'

// 文档信息 VO
export interface DocumentVO {
  id: number // 编码 自增
  module: string // 模块
  topicId: number // 关联主题id
  adminId: number // 创建人
  title: string // 标题
  fileIds: string // 附件ids
  content: string // 文档内容
  mdContent: string // markdown文档内容
}

// 文档信息 API
export const DocumentApi = { 
  // 查询文档信息分页
  getDocumentPage: async (params: any) => {
    return await request.get({ url: `/basedata/document/page`, params })
  },

  // 查询文档信息详情
  getDocument: async (id: number) => {
    return await request.get({ url: `/basedata/document/get?id=` + id })
  },

  // 新增文档信息
  createDocument: async (data: DocumentVO) => {
    return await request.post({ url: `/basedata/document/create`, data })
  },

  // 修改文档信息
  updateDocument: async (data: DocumentVO) => {
    return await request.put({ url: `/basedata/document/update`, data })
  },

  // 删除文档信息
  deleteDocument: async (id: number) => {
    return await request.delete({ url: `/basedata/document/delete?id=` + id })
  },

  // 导出文档信息 Excel
  exportDocument: async (params) => {
    return await request.download({ url: `/basedata/document/export-excel`, params })
  },
}
