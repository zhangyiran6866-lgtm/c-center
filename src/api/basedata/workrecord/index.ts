import request from '@/config/axios'

// 工作记录 VO
export interface WorkRecordVO {
  id?: number // 主键id
  taskId: number // 任务id
  title: string // 工作内容
  startTime: Date // 开始时间
  endTime: Date // 结束时间
  remark: string // 工作描述
}

// 工作记录 API
export const WorkRecordApi = {
  // 查询工作记录分页
  getWorkRecordPage: async (params: any) => {
    return await request.get({ url: `/basedata/work-record/page`, params })
  },

  // 查询工作记录详情
  getWorkRecord: async (id: number) => {
    return await request.get({ url: `/basedata/work-record/get?id=` + id })
  },

  // 新增工作记录
  createWorkRecord: async (data: WorkRecordVO) => {
    return await request.post({ url: `/basedata/work-record/create`, data })
  },

  // 修改工作记录
  updateWorkRecord: async (data: WorkRecordVO) => {
    return await request.put({ url: `/basedata/work-record/update`, data })
  },

  // 删除工作记录
  deleteWorkRecord: async (id: number) => {
    return await request.delete({ url: `/basedata/work-record/delete?id=` + id })
  },

  // 导出工作记录 Excel
  exportWorkRecord: async (params) => {
    return await request.download({ url: `/basedata/work-record/export-excel`, params })
  },

  // 选择任务下拉列表
  getWorkRecordTask: async () => {
    return await request.get({ url: `/basedata/task/getList` })
  }
}
