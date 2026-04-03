import request from '@/config/axios'

// 项目成员 VO
export interface ProjectUserVO {
  id?: number // 编码 自增
  uid: number // 项目成员id
  projectId: number // 关联项目id
}

// 项目成员 API
export const ProjectUserApi = {
  // 查询项目成员分页
  getProjectUserPage: async (params: any) => {
    return await request.get({ url: `/basedata/project-user/page`, params })
  },

  // 查询项目成员详情
  getProjectUser: async (id: number) => {
    return await request.get({ url: `/basedata/project-user/get?id=` + id })
  },

  // 新增项目成员
  createProjectUser: async (data: ProjectUserVO) => {
    return await request.post({ url: `/basedata/project-user/create`, data })
  },

  // 修改项目成员
  updateProjectUser: async (data: ProjectUserVO) => {
    return await request.put({ url: `/basedata/project-user/update`, data })
  },

  // 删除项目成员
  deleteProjectUser: async (id: number) => {
    return await request.delete({ url: `/basedata/project-user/delete?id=` + id })
  },

  // 导出项目成员 Excel
  exportProjectUser: async (params) => {
    return await request.download({ url: `/basedata/project-user/export-excel`, params })
  }
}
