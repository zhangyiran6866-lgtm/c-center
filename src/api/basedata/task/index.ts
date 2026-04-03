import request from '@/config/axios'

// 任务 VO
export interface TaskVO {
  id: number // 编码 自增
  pid: number // 父任务id
  groupId: number // 任务组id
  title: string // 主题
  projectId: number // 关联项目id
  testId: number // 关联测试id
  adminId: number // 创建人
  planHours: number // 预估工时
  endTime: number // 预计结束时间
  overTime: number // 实际结束时间
  directorUid: number // 指派给(负责人)
  assistAdminIds: string // 协助人员，如:1,2,3
  cate: boolean // 所属工作类型
  type: boolean // 任务类型
  beforeTask: number // 前置任务id
  isBug: boolean // 是否是问题缺陷,1是,0否
  priority: boolean // 优先级:1低,2中,3高,4紧急
  flowStatus: boolean // 流转状态：1待办的,2进行中,3已完成,4已拒绝,5已关闭
  doneRatio: number // 完成进度：0,20,40,50,60,80,100
  content: string // 任务描述
  mdContent: string // markdown任务描述
}

// 任务 API
export const TaskApi = {
  // 查询任务分页
  getTaskPage: async (params: any) => {
    return await request.get({ url: `/basedata/task/taskPage`, params })
  },
  getPage:async(params:any)=>{
    return await request.get({ url: `/basedata/task/page`, params })
  },
  // 查询任务详情
  getTask: async (id: number) => {
    return await request.get({ url: `/basedata/task/get?id=` + id })
  },

  //查询任务填报
  getTaskFill: async (id: number) => {
    return await request.get({ url: `/basedata/task/formDataByTaskId?id=` + id })
  },

  // 新增日常任务
  createDailyTask: async (data) =>{
    return await request.post({ url: `/basedata/task/createTaskList`, data })
  },

  // 修改日常任务
  updateDailyTask: async (data) => {
    return await request.post({ url:'/basedata/task/updateTaskList',data})
  },

  // 根据任务组id查询任务详情
  getDailyTask: async (id: number) =>{
    return await request.get({ url: `/basedata/task/getListByGroupId?groupId=` + id })
  },

  // 新增任务
  createTask: async (data: TaskVO) => {
    return await request.post({ url: `/basedata/task/create`, data })
  },

  // 修改任务
  updateTask: async (data: TaskVO) => {
    return await request.put({ url: `/basedata/task/update`, data })
  },

  // 删除任务
  deleteTask: async (id: number) => {
    return await request.delete({ url: `/basedata/task/delete?id=` + id })
  },

  // 导出任务 Excel
  exportTask: async (params) => {
    return await request.download({ url: `/basedata/task/export-excel`, params })
  },

  // 更新任务打分
  updateTaskScore: async (params) => {
    return await request.get({ url: `/basedata/task/updateScorerStatus`, params })
  },

  // 创建单个任务打分
  createTaskScore: async (params) => {
    return await request.get({ url: `/basedata/task/score`, params })
  }
}
