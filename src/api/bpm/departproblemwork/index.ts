import request from '@/config/axios'

// 部门问题协同信息 VO
export interface DepartProblemWorkVO {
  id: number // 主键id
  userId: number // 发起人用户id
  projectName: string // 项目发起名称
  type: number // 类型
  problemDescription: string // 问题描述
  startTime: Date // 发起时间
  endTime: Date // 期望完成时间
  isUrgent: number // 是否紧急
  processInstanceId: string // 流程实例id
  seriousType: string // 问题严重类型
  auditStatus: string // 审批状态
  remark: string // 备注
  processingStatus: string // 处理状态
  imageUrl: string // 图片
}

// 部门问题协同信息 API
export const DepartProblemWorkApi = {
  // 查询部门问题协同信息分页
  getDepartProblemWorkPage: async (params: any) => {
    return await request.get({ url: `/bpm/depart-problem-work/page`, params })
  },

  // 查询部门问题协同信息详情
  getDepartProblemWork: async (id: number) => {
    return await request.get({ url: `/bpm/depart-problem-work/get?id=` + id })
  },

  // 新增部门问题协同信息
  createDepartProblemWork: async (data: DepartProblemWorkVO) => {
    return await request.post({ url: `/bpm/depart-problem-work/create`, data })
  },
  // 修改部门问题协同信息
  updateDepartProblemWork: async (data: DepartProblemWorkVO) => {
    return await request.put({ url: `/bpm/depart-problem-work/update`, data })
  },

  // 删除部门问题协同信息
  deleteDepartProblemWork: async (id: number) => {
    return await request.delete({ url: `/bpm/depart-problem-work/delete?id=` + id })
  },

  // 导出部门问题协同信息 Excel
  exportDepartProblemWork: async (params) => {
    return await request.download({ url: `/bpm/depart-problem-work/export-excel`, params })
  },
}
