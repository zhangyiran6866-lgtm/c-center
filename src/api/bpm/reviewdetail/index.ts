import request from '@/config/axios'

// 评审信息细 VO
export interface ReviewDetailVO {
  id: number // 编码自增
  infoId: number // 评审ID
  score: number // 分值
  totalScore: number // 总分
  avgScore: number // 平均分
  describe: string // 说明
}

// 评审信息细 API
export const ReviewDetailApi = {
  // 查询评审信息细分页
  getReviewDetailPage: async (params: any) => {
    return await request.get({ url: `/bpm/reviewdetail/page`, params })
  },

  // 查询评审信息细详情
  getReviewDetail: async (id: number) => {
    return await request.get({ url: `/bpm/reviewdetail/get?id=` + id })
  },

  // 新增评审信息细
  createReviewDetail: async (data: ReviewDetailVO) => {
    return await request.post({ url: `/bpm/reviewdetail/create`, data })
  },

  // 修改评审信息细
  updateReviewDetail: async (data: ReviewDetailVO) => {
    return await request.put({ url: `/bpm/reviewdetail/update`, data })
  },

  // 删除评审信息细
  deleteReviewDetail: async (id: number) => {
    return await request.delete({ url: `/bpm/review-detail/delete?id=` + id })
  },

  // 导出评审信息细 Excel
  exportReviewDetail: async (params) => {
    return await request.download({ url: `/bpm/review-detail/export-excel`, params })
  }
}
