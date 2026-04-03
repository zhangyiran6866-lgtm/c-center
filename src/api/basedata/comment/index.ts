import request from '@/config/axios'

// 评论信息 VO
export interface CommentVO {
  id?: number | undefined // 编码 自增
  module: string // 模块
  topicId: number | undefined // 关联主题id
  pid?: number // 回复内容id
  padminId?: number // 回复内容用户id
  padminName?: string
  adminName?: string
  createTime?: Date
  adminId?: number // 创建人
  content: string // 评论内容
  mdContent?: string // 评markdown论内容
}

// 评论信息 API
export const CommentApi = {
  // 查询评论信息分页
  getCommentPage: async (params: any) => {
    return await request.get({ url: `/basedata/comment/page`, params })
  },

  // 查询评论信息详情
  getComment: async (id: number) => {
    return await request.get({ url: `/basedata/comment/get?id=` + id })
  },

  // 新增评论信息
  createComment: async (data: CommentVO) => {
    return await request.post({ url: `/basedata/comment/create`, data })
  },

  // 修改评论信息
  updateComment: async (data: CommentVO) => {
    return await request.put({ url: `/basedata/comment/update`, data })
  },

  // 删除评论信息
  deleteComment: async (id: number) => {
    return await request.delete({ url: `/basedata/comment/delete?id=` + id })
  },

  // 导出评论信息 Excel
  exportComment: async (params) => {
    return await request.download({ url: `/basedata/comment/export-excel`, params })
  },
  // 根据主题id获取和模块获取评论信息
  getCommentLists: async (data: any) => {
    return await request.post({ url: `/basedata/comment/getCommentLists`, data })
  },
  // 回复评论信息
  replayComment: async (data: CommentVO) => {
    return await request.post({ url: `/basedata/comment/reply`, data })
  }
}
