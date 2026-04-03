import request from '@/config/axios'

// 计划 API
export const PlanApi = {
  // 查询计划分页
  getPlanPage: async (data: any) => {
    return await request.post({ url: `/basedata/task-plan/page`, data })
  },

  //新建计划
  createPlan: async (data: any) => {
    return await request.post({ url: `/basedata/task-plan/create`, data })
  },

  // 更新计划
  updatePlan: async (data: any) => {
    return await request.post({ url: `/basedata/task-plan/updateTaskList`, data })
  },

  // 删除计划
  deletePlan: async (id: number) => {
    return await request.delete({ url: `/basedata/task-plan/delete?groupId=${id}` })
  },

  // 查询计划详情
  getPlanDetail: async (id: number) => {
    return await request.get({ url: `/basedata/task-plan/get?id=${id}` })
  },

  // 审核计划
  auditPlan: async (params: any) => {
    return await request.get({ url: `/basedata/task-plan/audit`, params })
  },

}
