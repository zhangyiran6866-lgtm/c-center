import request from '@/config/axios'

// 包装设计信息 VO
export interface PackageDesignVO {
  id: number // 编码自增
  designName: string // 设计名称
  designerUserId: number // 设计师ID
  designDate: Date // 设计日期
  dimensions: string // 尺寸大小
  status: string // 状态
  imgs: string // 图片json
  videoUrl: string // 视频json
}

// 包装设计信息 API
export const PackageDesignApi = {
  // 查询包装设计信息分页
  getPackageDesignPage: async (params: any) => {
    return await request.get({ url: `/basedata/package-design/page`, params })
  },

  // 查询包装设计信息列表
  getPackageDesignList: async () => {
    return await request.get({ url: `/basedata/package-design/list` })
  },

  // 查询包装设计信息详情
  getPackageDesign: async (id: number) => {
    return await request.get({ url: `/basedata/package-design/get?id=` + id })
  },

  // 新增包装设计信息
  createPackageDesign: async (data: PackageDesignVO) => {
    return await request.post({ url: `/basedata/package-design/create`, data })
  },

  // 修改包装设计信息
  updatePackageDesign: async (data: PackageDesignVO) => {
    return await request.put({ url: `/basedata/package-design/update`, data })
  },

  // 删除包装设计信息
  deletePackageDesign: async (id: number) => {
    return await request.delete({ url: `/basedata/package-design/delete?id=` + id })
  },

  // 导出包装设计信息 Excel
  exportPackageDesign: async (params) => {
    return await request.download({ url: `/basedata/package-design/export-excel`, params })
  },
}
