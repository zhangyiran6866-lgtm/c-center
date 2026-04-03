import request from '@/config/axios'

// 项目 VO
export interface ProjectVO {
  id: number // 编码 自增
  name: string // 项目名称
  productId: number // 关联产品id
  adminId: number // 创建人
  directorUid: number // 项目负责人
  startTime: number // 项目开始时间
  endTime: number // 项目结束时间
  status: boolean // 状态：状态：0未设置,1未开始,2进行中,3已完成,4已关闭
  stepSort: number // 当前审核步骤
  content: string // 项目描述
  mdContent: string // markdown项目描述
}

// 项目 API
export const ProjectApi = {
  // 查询项目分页
  getProjectPage: async (params: any) => {
    return await request.get({ url: `/basedata/project/page`, params })
  },
  // 查询项目列表不分页，且进行中
  progressList: async () => {
    return await request.get({ url: `/basedata/project/projectList` })
  },
  // 查询项目详情
  getProject: async (id: any) => {
    return await request.get({ url: `/basedata/project/get?id=` + id })
  },

  // 新增项目
  createProject: async (data: ProjectVO) => {
    return await request.post({ url: `/basedata/project/create`, data })
  },

  // 修改项目
  updateProject: async (data: ProjectVO) => {
    return await request.put({ url: `/basedata/project/update`, data })
  },

  // 删除项目
  deleteProject: async (id: number) => {
    return await request.delete({ url: `/basedata/project/delete?id=` + id })
  },

  // 导出项目 Excel
  exportProject: async (params) => {
    return await request.download({ url: `/basedata/project/export-excel`, params })
  },

  // 查询产品分页
  getProductPage: async (params?: any) => {
    return await request.get({ url: `/basedata/pjproduct/list`, params })
  },
  //根据项目获取所对应的任务
  getProductTask: async (params: any) => {
    return await request.get({ url: `/basedata/project/getProjrctTask`, params })
  },
  //根据项目获取所对应的工作记录
  getProductWorkList: async (params: any) => {
    return await request.get({ url: `/basedata/project/getWorkRecordList`, params })
  },
  //根据项目获取所对应的工作文档
  getProductDocument: async (data: any) => {
    return await request.post({ url: `basedata/document/getDocumentList`, data })
  },
  //获取项目下拉列表
  getProjectList: async () => {
    return await request.get({ url: `/basedata/project/list` })
  },

  // 获取项目概况
  getProjectSurvey: async (id: number) => {
    return await request.get({ url: `/basedata/project/getProjectSurvey?projectId=${id}` })
  },

  // 获取项目图表概况
  getProjectProgress: async (id: number) => {
    return await request.get({ url: `/basedata/project/getProjectProgress?projectId=${id}` })
  },
  // 获取对应项目指派人列表
  getProjectPerson: async (id: number) => {
    return await request.get({ url: `/basedata/project/getProjectUserList?projectId=${id}` })
  },
  //根据项目获取所对应的项目成员
  getProductPerson: async (params: any) => {
    return await request.get({ url: `basedata/project/getProjectUserName`, params })
  },
  // 查询任务甘特图数据
  getProjectGanttChartList: async (id: number) => {
    return await request.get({ url: `/basedata/project/getProjectGanttChartList?projectId=` + id })
  },
  // 获取附件流数据
  getProjectFileEvent: async (url: string) => {
    return await request.get({
      url: `/basedata/file-interfix/download?fileUrl=` + url
      // responseType: 'blob'
    })
  },
  // 新建时初始化的项目阶段
  getProjectStage: async () => {
    return await request.get({ url: `/basedata/project/getProjectStep` })
  },

  //根据任务获取所对应的工作记录
  getTaskWorkList: async (params: any) => {
    return await request.get({ url: `basedata/task/getWorkRecord`, params })
  },
  //项目阶段确定
  confirmProject: async (data: any) => {
    return await request.post({ url: `basedata/project/confirmProject`, data })
  },
  //获取当前可退回的项目阶段
  getReturnList: async (params: any) => {
    return await request.get({ url: `basedata/project/getReturnProjectStep`, params })
  },
  //退回到某一个阶段
  ReturnStageProject: async (data: any) => {
    return await request.post({ url: `/basedata/project/returnProjectStep`, data })
  }
}
