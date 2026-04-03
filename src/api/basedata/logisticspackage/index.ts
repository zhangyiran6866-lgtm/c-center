import request from '@/config/axios'

// 物流包装信息 VO
export interface LogisticsPackageVO {
  id: number // 编码自增
  type: string // 类型
  dimensions: string // 尺寸大小
  weight: string // 重量
  meterial: string // 材料
  quantity: string // 可容数量
  labelStandard: string // 标签标准
  cost: string // 成本
  supplierId: number // 供应商
  batchNo: string // 批次号
  status: string // 状态
}

// 物流包装信息 API
export const LogisticsPackageApi = {
  // 查询物流包装信息分页
  getLogisticsPackagePage: async (params: any) => {
    return await request.get({ url: `/basedata/logistics-package/page`, params })
  },

  // 查询物流包装信息详情
  getLogisticsPackage: async (id: number) => {
    return await request.get({ url: `/basedata/logistics-package/get?id=` + id })
  },

  // 查询物流包装信息不分页
  getLogisticsPackageList: async () => {
    return await request.get({ url: `/basedata/logistics-package/list`})
  },

  // 新增物流包装信息
  createLogisticsPackage: async (data: LogisticsPackageVO) => {
    return await request.post({ url: `/basedata/logistics-package/create`, data })
  },

  // 修改物流包装信息
  updateLogisticsPackage: async (data: LogisticsPackageVO) => {
    return await request.put({ url: `/basedata/logistics-package/update`, data })
  },

  // 删除物流包装信息
  deleteLogisticsPackage: async (id: number) => {
    return await request.delete({ url: `/basedata/logistics-package/delete?id=` + id })
  },

  // 导出物流包装信息 Excel
  exportLogisticsPackage: async (params) => {
    return await request.download({ url: `/basedata/logistics-package/export-excel`, params })
  },
}
