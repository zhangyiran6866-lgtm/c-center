import request from '@/config/axios'

// 评审信息 VO
export interface ReviewInfoVO {
  id: number // 编码自增
  userId: number // 用户ID
  userName: string // 评审对象
  applyUserId: number // 申请人ID
  title: string // 评审标题
  content: string // 评审内容
}

// 评审信息 API
export const ReviewInfoApi = {
  // 查询评审信息分页
  getReviewInfoPage: async (params: any) => {
    return await request.get({ url: `/bpm/review-info/page`, params })
  },

  // 查询评审信息详情
  getReviewInfo: async (id: number) => {
    return await request.get({ url: `/bpm/review-info/get?id=` + id })
  },

  // 新增评审信息
  createReviewInfo: async (data: ReviewInfoVO) => {
    return await request.post({ url: `/bpm/review-info/create`, data })
  },

  // 修改评审信息
  updateReviewInfo: async (data: ReviewInfoVO) => {
    return await request.put({ url: `/bpm/review-info/update`, data })
  },

  // 删除评审信息
  deleteReviewInfo: async (id: number) => {
    return await request.delete({ url: `/bpm/review-info/delete?id=` + id })
  },

  // 导出评审信息 Excel
  exportReviewInfo: async (params) => {
    return await request.download({ url: `/bpm/review-info/export-excel`, params })
  }
}