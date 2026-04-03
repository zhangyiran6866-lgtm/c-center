import request from '@/config/axios'

// 产品信息 VO
export interface PjproductVO {
  id: number // 编码 自增
  name: string // 产品名称
  adminId?: number // 创建人
  directorUid?: number // 产品负责人
  checkAdminIds?: string // 评审人，如:1,2,3
  isOpen?: boolean // 是否公开：1是,2否
  content?: string // 产品描述
  mdContent?: string // markdown产品描述
  status?: boolean // 状态：1关闭,0开启
}

// 产品信息 API
export const PjproductApi = {
  // 查询产品信息分页
  getPjproductPage: async (params: any) => {
    return await request.get({ url: `/basedata/pjproduct/page`, params })
  },

  // 查询产品信息详情
  getPjproduct: async (id: number) => {
    return await request.get({ url: `/basedata/pjproduct/get?id=` + id })
  },

  // 新增产品信息
  createPjproduct: async (data: PjproductVO) => {
    return await request.post({ url: `/basedata/pjproduct/create`, data })
  },

  // 修改产品信息
  updatePjproduct: async (data: PjproductVO) => {
    return await request.put({ url: `/basedata/pjproduct/update`, data })
  },

  // 删除产品信息
  deletePjproduct: async (id: number) => {
    return await request.delete({ url: `/basedata/pjproduct/delete?id=` + id })
  },

  // 导出产品信息 Excel
  exportPjproduct: async (params) => {
    return await request.download({ url: `/basedata/pjproduct/export-excel`, params })
  },

  // 产品立项
  pjproductProject: async (data: any) => {
    return await request.post({ url: `/bpm/project/Create`, data })
  },
  // 修改状态
  pjproductProjectStatus: async (data: any) => {
    return await request.post({ url: `/basedata/pjproduct/updateStatus`, data })
  },
  // 查询产品信息关联项目
  getPjproductDetail: async (id: number) => {
    return await request.get({ url: `/basedata/pjproduct/getProductSurvey?productId=` + id })
  },
  // 产品审核
  pjproductProjectAduit: async (data: any) => {
    return await request.post({ url: `basedata/pjproduct/audit`, data })
  }
}
