import request from '@/config/axios'

// 任务类型 VO
export interface TasktypeVO {
  id: number // 编码 自增
  name: string // 类型名称
  formId: number // 关联表单
  status: string // 是否启用1：启用，0：禁用
  deptId: number // 部门ID
  type: string // 类型：1:销售任务，2：其他任务
}

// 任务类型 API
export const TaskTypeApi = {
  // 查询任务类型分页
  getTaskTypePage: async (params: any) => {
    return await request.get({ url: `/basedata/tasktype/page`, params })
  },

  // 查询任务类型不分页
  getTaskTypeList: async () => {
    return await request.get({ url: `/basedata/tasktype/list` })
  },

  // 查询任务类型详情
  getTaskType: async (id: number) => {
    return await request.get({ url: `/basedata/tasktype/get?id=` + id })
  },

  // 新增任务类型
  createTaskType: async (data: TasktypeVO) => {
    return await request.post({ url: `/basedata/tasktype/create`, data })
  },

  // 修改任务类型
  updateTaskType: async (data: TasktypeVO) => {
    return await request.put({ url: `/basedata/tasktype/update`, data })
  },

  // 删除任务类型
  deleteTaskType: async (id: number) => {
    return await request.delete({ url: `/basedata/tasktype/delete?id=` + id })
  },

  // 导出任务类型 Excel
  exportTaskType: async (params) => {
    return await request.download({ url: `/basedata/tasktype/export-excel`, params })
  }
}
