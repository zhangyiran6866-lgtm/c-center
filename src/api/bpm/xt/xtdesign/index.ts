import request from '@/config/axios'

// 协同 设计需求 VO
export interface XtDesignVO {
  id: number // 协同表单主键
  userId: number // 申请人
  type: number // 协同类型
  title: string // 需求标题
  detail: string // 需求说明
  startTime: Date // 开始时间
  endTime: Date // 期望完成时间
  day: number // 参考图片
  status: number // 审批结果
  processInstanceId: string // 流程实例的编号
}

// 协同 设计需求 API
export const XtDesignApi = {
  // 查询协同 设计需求分页
  getXtDesignPage: async (params: any) => {
    return await request.get({ url: `/bpm/xt-design/page`, params })
  },

  // 查询协同 设计需求详情
  getXtDesign: async (id: number) => {
    return await request.get({ url: `/bpm/xt-design/get?id=` + id })
  },

  // 新增协同 设计需求
  createXtDesign: async (data: XtDesignVO) => {
    return await request.post({ url: `/bpm/xt-design/create`, data })
  },

  // 修改协同 设计需求
  updateXtDesign: async (data: XtDesignVO) => {
    return await request.put({ url: `/bpm/xt-design/update`, data })
  },

  // 删除协同 设计需求
  deleteXtDesign: async (id: number) => {
    return await request.delete({ url: `/bpm/xt-design/delete?id=` + id })
  },

  // 导出协同 设计需求 Excel
  exportXtDesign: async (params) => {
    return await request.download({ url: `/bpm/xt-design/export-excel`, params })
  },
}