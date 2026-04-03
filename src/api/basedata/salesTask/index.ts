import request from '@/config/axios'

// 销售任务 API
export const SalesTaskApi = {
  // 查询销售任务列表
  getSalesTaskList: async ( data: any) => {
    return await request.post({ url: '/basedata/task/taskBoard', data })
  },
  // 查询销售任务详情
  getSalesTaskDetail: async (id: number) => {
    return await request.get({ url: `/basedata/salesTask/detail/${id}` })
  }
}